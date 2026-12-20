#!/usr/bin/env node
// Hong Kong 3D Objects — MCP server (stdio, no dependencies, Node >= 18)
// Tools proxy to the public REST API; uploads enter the human-review queue.
import { constants } from "node:fs";
import { open } from "node:fs/promises";
import { createInterface } from "node:readline";

const API = (process.env.HK3D_API_BASE || "https://hk3d.johnny-co.tech").replace(/\/$/, "");
const ASSET_ORIGINS = new Set([new URL(API).origin, "https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev",
  ...(process.env.HK3D_SUBMISSION_ASSET_ORIGINS || "").split(",").map(s=>s.trim())]);
const MAX_GLB = 20 * 1024 * 1024;
const MAX_PREVIEW = 5 * 1024 * 1024;
const CATEGORIES = ["transport","food","street","culture","buildings","convenience"];
const LICENCES = ["CC0","CC BY 4.0","CC BY-SA 4.0","CC BY-NC 4.0",
  "own scan, check before commercial use","other, check before commercial use"];

const TOOLS = [
  { name: "search_objects",
    description: "Keyword search / list Hong Kong 3D assets (q, category, theme filters).",
    inputSchema: { type: "object", properties: {
      q: { type: "string" }, category: { type: "string" }, theme: { type: "string" },
      limit: { type: "integer", minimum: 1, maximum: 50, default: 20 },
      offset: { type: "integer", minimum: 0, default: 0 } } } },
  { name: "natural_search",
    description: "Natural-language search in Cantonese/Chinese/English, e.g. 茶餐廳飲嘢.",
    inputSchema: { type: "object", required: ["q"], properties: {
      q: { type: "string" }, limit: { type: "integer", minimum: 1, maximum: 50, default: 20 } } } },
  { name: "get_object",
    description: "Get one 3D asset by numeric id.",
    inputSchema: { type: "object", required: ["id"], properties: { id: { type: "integer", minimum: 1 } } } },
  { name: "list_themes",
    description: "List theme slugs with object counts.",
    inputSchema: { type: "object", properties: {} } },
  { name: "list_comments",
    description: "List visible comments on a 3D asset by object id.",
    inputSchema: { type: "object", required: ["object_id"], properties: {
      object_id: { type: "integer", minimum: 1 },
      limit: { type: "integer", minimum: 1, maximum: 50, default: 20 },
      offset: { type: "integer", minimum: 0, default: 0 } } } },
  { name: "add_comment",
    description: "Post a comment on a 3D asset. Login required: auth_token = Authgear JWT, or set HK3D_AUTH_TOKEN env.",
    inputSchema: { type: "object", required: ["object_id","body"], properties: {
      object_id: { type: "integer", minimum: 1 }, body: { type: "string", maxLength: 1000 },
      auth_token: { type: "string" } } } },
  { name: "upload_submission",
    description: "Upload a self-contained GLB v2 for human review (max 20MB, 5 attempts/hour/IP). Provide exactly one of glb_path (local file), glb_base64, or glb_url (allowed HTTPS asset origin). Optional preview_path / preview_base64.",
    inputSchema: { type: "object", required: ["name","title_zh","author","category","licence"], properties: {
      name: { type: "string" }, title_zh: { type: "string" }, author: { type: "string" },
      category: { type: "string", enum: CATEGORIES },
      licence: { type: "string", enum: LICENCES },
      themes: { type: "string" }, description: { type: "string" }, tags: { type: "string" },
      glb_path: { type: "string", description: "Local path to a .glb file" },
      glb_base64: { type: "string" }, glb_url: { type: "string" },
      preview_path: { type: "string" }, preview_base64: { type: "string" } } } },
];

const text = (d) => ({ content: [{ type: "text", text: JSON.stringify(d, null, 2) }] });
const err = (m) => ({ content: [{ type: "text", text: String(m) }], isError: true });
async function readLocal(path, limit) {
  const file = await open(path, process.platform === "win32" ? "r" : constants.O_RDONLY | constants.O_NONBLOCK);
  try {
    const stat = await file.stat();
    if (!stat.isFile() || stat.size > limit) throw new Error("expected a regular file within the upload size limit");
    const bytes = Buffer.alloc(stat.size + 1);
    let offset = 0;
    while (offset < bytes.length) {
      const { bytesRead } = await file.read(bytes,offset,bytes.length-offset,offset);
      if (!bytesRead) break;
      offset += bytesRead;
    }
    if (offset !== stat.size) throw new Error("file changed while reading");
    return bytes.subarray(0,offset);
  } finally { await file.close(); }
}
function decodeFile(value, limit) {
  if (typeof value !== "string") throw new Error("invalid base64 file");
  const encoded = value.replace(/^data:[^,]*,/, "").replace(/\s/g, "");
  if (encoded.length > 4*Math.ceil(limit/3)) throw new Error("file too large");
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded) || encoded.length%4===1) throw new Error("invalid base64 file");
  const bytes = Buffer.from(encoded,"base64");
  if (bytes.length > limit) throw new Error("file too large");
  return bytes;
}
async function readGlbUrl(value) {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || !ASSET_ORIGINS.has(url.origin) || !/\.glb$/i.test(url.pathname))
    throw new Error("glb_url must be a .glb on an allowed HTTPS asset origin; use glb_base64 otherwise");
  const r = await fetch(url,{redirect:"error",signal:AbortSignal.timeout(15000)});
  const type = r.headers.get("Content-Type")?.split(";",1)[0].trim().toLowerCase();
  if (!r.ok || (type && !["model/gltf-binary","application/octet-stream"].includes(type)) || Number(r.headers.get("Content-Length")) > MAX_GLB) {
    await r.body?.cancel();
    throw new Error("glb_url did not return a GLB within the upload size limit");
  }
  const chunks = [];
  let size = 0;
  if (r.body) for await (const bytes of r.body) {
    size += bytes.length;
    if (size > MAX_GLB) throw new Error("GLB too large (max 20MB)");
    chunks.push(bytes);
  }
  return Buffer.concat(chunks,size);
}
function previewType(bytes) {
  if (bytes.subarray(0,3).equals(Buffer.from([0xff,0xd8,0xff]))) return ["jpg","image/jpeg"];
  if (bytes.subarray(0,8).equals(Buffer.from("89504e470d0a1a0a","hex"))) return ["png","image/png"];
  if (bytes.toString("ascii",0,4)==="RIFF" && bytes.toString("ascii",8,12)==="WEBP") return ["webp","image/webp"];
  throw new Error("preview must be JPG, PNG or WebP");
}
async function apiGet(path) {
  const r = await fetch(API + path);
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("API " + r.status + ": " + JSON.stringify(body));
  return body;
}
async function callTool(name, a = {}) {
  if (name === "search_objects") {
    const p = new URLSearchParams({ limit: String(Math.min(50, a.limit || 20)), offset: String(a.offset || 0) });
    for (const k of ["q","category","theme"]) if (a[k]) p.set(k, a[k]);
    return text(await apiGet("/api/v1/objects?" + p));
  }
  if (name === "natural_search") {
    if (!a.q) return err("q required");
    const p = new URLSearchParams({ q: a.q, limit: String(Math.min(50, a.limit || 20)) });
    return text(await apiGet("/api/v1/search?" + p));
  }
  if (name === "get_object") return text(await apiGet("/api/v1/objects/" + Number(a.id)));
  if (name === "list_themes") return text(await apiGet("/api/v1/themes?limit=200"));
  if (name === "list_comments") {
    const p = new URLSearchParams({ limit: String(Math.min(50, a.limit || 20)), offset: String(a.offset || 0) });
    return text(await apiGet("/api/v1/objects/" + Number(a.object_id) + "/comments?" + p));
  }
  if (name === "add_comment") {
    const tok = a.auth_token || process.env.HK3D_AUTH_TOKEN || "";
    if (!tok) return err("login_required: pass auth_token (Authgear JWT) or set HK3D_AUTH_TOKEN");
    const r = await fetch(API + "/api/v1/objects/" + Number(a.object_id) + "/comments", {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + tok },
      body: JSON.stringify({ body: String(a.body || "") }) });
    const body = await r.json().catch(() => ({}));
    return r.ok ? text(body) : err("API " + r.status + ": " + JSON.stringify(body));
  }
  if (name === "upload_submission") {
    const sources = ["glb_path","glb_base64","glb_url"].filter((k) => a[k]);
    if (sources.length !== 1) return err("provide exactly one of glb_path, glb_base64, glb_url");
    if (a.preview_path && a.preview_base64) return err("provide at most one preview source");
    if (a.glb_path && !/\.glb$/i.test(a.glb_path)) return err("local model must have a .glb extension");
    const buf = a.glb_path ? await readLocal(a.glb_path,MAX_GLB) : a.glb_base64 ? decodeFile(a.glb_base64,MAX_GLB) : await readGlbUrl(a.glb_url);
    if (buf.length < 24 || buf.toString("ascii",0,4) !== "glTF" || buf.readUInt32LE(4) !== 2 || buf.readUInt32LE(8) !== buf.length)
      return err("model must be a binary GLB v2 file");
    const form = new FormData();
    for (const k of ["name","title_zh","author","category","licence","themes","description","tags"])
      if (a[k] !== undefined) {
        if (typeof a[k] !== "string") return err("invalid " + k);
        form.set(k,a[k]);
      }
    form.set("model", new Blob([buf], { type: "model/gltf-binary" }), "model.glb");
    let preview = null;
    if (a.preview_path) preview = await readLocal(a.preview_path,MAX_PREVIEW);
    else if (a.preview_base64) preview = decodeFile(a.preview_base64,MAX_PREVIEW);
    if (preview) {
      const [ext,type] = previewType(preview);
      if (a.preview_path && !(new RegExp(ext==="jpg" ? "\\.jpe?g$" : "\\."+ext+"$","i")).test(a.preview_path))
        return err("local preview extension must match the image type");
      form.set("preview",new Blob([preview],{type}),"preview."+ext);
    }
    const r = await fetch(API + "/api/v1/submissions", { method:"POST",body:form,redirect:"error",signal:AbortSignal.timeout(60000) });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) return err("upload failed HTTP " + r.status + ": " + JSON.stringify(body));
    return text({ ...body, message: "Uploaded for human review; published after admin approval." });
  }
  return err("unknown tool: " + name);
}

const send = (o) => process.stdout.write(JSON.stringify(o) + "\n");
const rl = createInterface({ input: process.stdin });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let m; try { m = JSON.parse(line); } catch { return; }
  const id = m.id !== undefined ? m.id : null;
  if (!m.method || m.method.startsWith("notifications/")) return;
  try {
    if (m.method === "initialize") send({ jsonrpc: "2.0", id, result: {
      protocolVersion: ["2025-03-26","2024-11-05"].includes(m.params?.protocolVersion)
        ? m.params.protocolVersion : "2025-03-26",
      capabilities: { tools: {} },
      serverInfo: { name: "hk-3d-objects", version: "1.0.0" } } });
    else if (m.method === "ping") send({ jsonrpc: "2.0", id, result: {} });
    else if (m.method === "tools/list") send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    else if (m.method === "tools/call") {
      let result;
      try { result = await callTool(m.params?.name, m.params?.arguments); }
      catch (e) { result = err("tool failed: " + (e.message || e)); }
      send({ jsonrpc: "2.0", id, result });
    }
    else send({ jsonrpc: "2.0", id, error: { code: -32601, message: "method not found: " + m.method } });
  } catch (e) {
    send({ jsonrpc: "2.0", id, error: { code: -32603, message: String(e.message || e) } });
  }
});
