import assert from "node:assert/strict";
import { setTimeout as sleep } from "node:timers/promises";

const source = new URL(process.env.HK3D_SOURCE_API || "https://hk-3d-objects-api.taigu3103.workers.dev");
const api = "/api/v1";
const account = process.env.CLOUDFLARE_ACCOUNT_ID;
const database = process.env.HK3D_D1_DATABASE_ID;
const token = process.env.CLOUDFLARE_API_TOKEN;
assert.ok(account && database && token, "Set CLOUDFLARE_ACCOUNT_ID, HK3D_D1_DATABASE_ID and CLOUDFLARE_API_TOKEN");

let nextRead = 0;
async function read(path, key) {
  let offset = 0, expected;
  const rows = [];
  do {
    await sleep(Math.max(0, nextRead - Date.now()));
    nextRead = Date.now() + 1100;
    const url = new URL(path, source);
    url.search = new URLSearchParams({ limit: 200, offset });
    const r = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    assert.ok(r.ok, `Source ${url.pathname} offset ${offset}: HTTP ${r.status}`);
    const result = await r.json();
    assert.ok(Array.isArray(result[key]), `Missing ${key} at ${url.pathname}`);
    const p = result.pagination;
    expected ??= p.total;
    assert.equal(p.total, expected, `Source changed while paging ${url.pathname}`);
    assert.equal(p.offset, offset);
    rows.push(...result[key]);
    if (p.next_offset === null) break;
    assert.ok(Number.isInteger(p.next_offset) && p.next_offset > offset);
    offset = p.next_offset;
  } while (true);
  assert.equal(rows.length, expected, `Incomplete source pagination at ${path}`);
  return rows;
}

async function query(sql, params = []) {
  const r = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/d1/database/${database}/query`, {
    method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ sql, params }), signal: AbortSignal.timeout(45_000),
  });
  const result = await r.json();
  if (!r.ok || !result.success || !result.result?.every(row => row.success))
    throw new Error(`D1 query failed (HTTP ${r.status}): ${result.errors?.map(error => error.message).join("; ")}`);
  return result.result[0].results;
}

async function write(table, rows, columns, onConflict) {
  const select = columns.map(column => `json_extract(value, '$.${column}')`).join(", ");
  const sql = `INSERT INTO ${table} (${columns.join(", ")}) SELECT ${select} FROM json_each(?) WHERE true ON CONFLICT(id) ${onConflict}`;
  for (let i = 0; i < rows.length; i += 25) {
    const batch = rows.slice(i, i + 25).map(row => Object.fromEntries(columns.map(column => [column, row[column]])));
    await query(sql, [JSON.stringify(batch)]);
  }
}

const objectFields = ["id", "name", "title_zh", "category", "themes", "description", "tags", "author", "licence", "model_url", "thumbnail_url", "created_at", "updated_at"];
const commentFields = ["id", "object_id", "author_name", "body", "created_at"];
const objects = await read(api + "/objects", "objects");
const sourceThemes = await read(api + "/themes", "themes");
const themes = new Map();
const comments = [];
assert.equal(new Set(objects.map(o => o.id)).size, objects.length, "Duplicate object IDs in source");
console.log(`Read ${objects.length} object records and ${sourceThemes.length} themes; checking public comments`);
for (const [index, object] of objects.entries()) {
  assert.ok(Number.isSafeInteger(object.id) && object.id > 0 && object.name && object.model_url, "Invalid source object");
  for (const field of ["model_url", "thumbnail_url"]) {
    if (object[field]) assert.equal(new URL(object[field]).protocol, "https:", `Invalid ${field} for ${object.id}`);
  }
  for (const slug of String(object.themes || "").split(",").map(s => s.trim()).filter(Boolean)) {
    themes.set(slug, (themes.get(slug) || 0) + 1);
  }
  const rows = await read(`${api}/objects/${object.id}/comments`, "comments");
  for (const row of rows) assert.equal(row.object_id, object.id);
  comments.push(...rows);
  if ((index + 1) % 50 === 0) console.log(`Checked comments for ${index + 1}/${objects.length} objects`);
}
assert.deepEqual(themes, new Map(sourceThemes.map(row => [row.theme, row.count])));
assert.equal(new Set(comments.map(c => c.id)).size, comments.length, "Duplicate comment IDs in source");

await write("objects", objects, objectFields, "DO UPDATE SET " + objectFields.slice(1).map(key => `${key}=excluded.${key}`).join(", "));
await write("comments", comments, commentFields, "DO NOTHING");
const [counts] = await query("SELECT (SELECT count(*) FROM objects) AS objects, (SELECT count(*) FROM comments WHERE status='visible') AS comments");
console.log(`Imported ${objects.length} objects, ${themes.size} themes, ${comments.length} public comments; destination totals: ${counts.objects} objects, ${counts.comments} public comments`);
