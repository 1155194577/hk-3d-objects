import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { timingSafeEqual } from "node:crypto";
import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { registerHooks } from "node:module";
import { createInterface } from "node:readline";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";

const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "cloudflare:workers")
      return { url:"data:text/javascript,export class WorkerEntrypoint {}",shortCircuit:true };
    return next(specifier,context);
  },
});
const { default: Worker } = await import("../api/worker.js");
const { default: Web } = await import("../web/worker.js");
hooks.deregister();
Object.defineProperty(crypto.subtle,"timingSafeEqual",{ value:timingSafeEqual });

const schema = await readFile(new URL("../api/schema.sql",import.meta.url),"utf8");
const origin = "https://catalog.example";
const api = "/api/v1/submissions";
const fields = { name:"Example <model>", title_zh:"測試", category:"street", author:"O'Neil", licence:"CC0" };
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jD1kAAAAASUVORK5CYII=","base64");
function glb(asset={asset:{version:"2.0"},scenes:[{}],scene:0}) {
  const json = Buffer.from(JSON.stringify(asset));
  const size = Math.ceil(json.length/4)*4;
  const bytes = Buffer.alloc(20+size,32);
  bytes.write("glTF");
  bytes.writeUInt32LE(2,4);
  bytes.writeUInt32LE(bytes.length,8);
  bytes.writeUInt32LE(size,12);
  bytes.write("JSON",16);
  json.copy(bytes,20);
  return bytes;
}
function form({ model=glb(), filename="model.glb", type="model/gltf-binary", preview, metadata=fields }={}) {
  const f = new FormData();
  for (const [key,value] of Object.entries(metadata)) f.set(key,value);
  f.set("model",new Blob([model],{type}),filename);
  if (preview) f.set("preview",new Blob([png],{type:"image/png"}),preview);
  return f;
}
function fixture(t) {
  const sql = new DatabaseSync(":memory:");
  sql.exec(schema);
  t.after(()=>sql.close());
  const state = { puts:0 };
  const assets = new Map();
  const DB = {
    prepare(query) {
      function bind(...args) {
        const result = (rows) => ({ success:true,results:rows,meta:{changes:0} });
        const exec = () => {
          if (state.failInsert && query.startsWith("INSERT INTO submissions")) throw new Error("injected insert failure");
          const stmt = sql.prepare(query);
          if (stmt.columns().length) return result(stmt.all(...args));
          const { changes,lastInsertRowid } = stmt.run(...args);
          return { success:true,meta:{ changes,last_row_id:lastInsertRowid } };
        };
        return { first:async()=>sql.prepare(query).get(...args) || null,all:async()=>result(sql.prepare(query).all(...args)),run:async()=>exec(),exec,bind };
      }
      return bind();
    },
    async batch(stmts) {
      sql.exec("BEGIN");
      try {
        const result = stmts.map(stmt=>stmt.exec());
        if (state.failPublish && stmts.length===2) throw new Error("injected batch failure");
        sql.exec("COMMIT");
        return result;
      } catch (error) { sql.exec("ROLLBACK"); throw error; }
    },
  };
  const BUCKET = {
    async put(key,value,{httpMetadata}) {
      if (++state.puts===state.failPut) throw new Error("injected put failure");
      const bytes = Buffer.from(await new Response(value).arrayBuffer());
      assets.set(key,{bytes,httpMetadata});
      await state.onPut?.(key);
    },
    async delete(keys) {
      if (state.failDelete) throw new Error("injected delete failure");
      for (const key of Array.isArray(keys)?keys:[keys]) assets.delete(key);
    },
    async get(key) {
      const asset = assets.get(key);
      return asset && { ...asset,body:new Response(asset.bytes).body,arrayBuffer:()=>new Response(asset.bytes).arrayBuffer(),
        size:asset.bytes.length,httpEtag:'"test"',
        writeHttpMetadata(headers){headers.set("Content-Type",asset.httpMetadata.contentType);} };
    },
  };
  const env = { DB,BUCKET,SITE_ORIGIN:origin,ADMIN_TOKEN:"test-admin-token" };
  const worker = Object.assign(new Worker(),{ env });
  let ip = 0;
  const request = (path,{admin,headers={},...options}={}) => worker.fetch(new Request(origin+path,{
    ...options, headers:{ "CF-Connecting-IP":"test-"+ ++ip,...(admin?{Authorization:"Bearer "+env.ADMIN_TOKEN}:{}),...headers },
  }));
  const submit = (body=form(),headers) => request(api,{method:"POST",body,headers});
  const review = (id,action,options={}) => request(api+"/"+id+"/"+action,{method:"POST",admin:true,...options});
  return { sql,state,assets,env,request,submit,review };
}
const json = async (response,status) => {
  const body = await response.json();
  assert.equal(response.status,status,JSON.stringify(body));
  return body;
};
const count = (f,table) => f.sql.prepare("SELECT COUNT(*) AS n FROM "+table).get().n;
const queue = (f,id) => f.sql.prepare("SELECT * FROM submissions WHERE id=?").get(id);

test("quota schema can be reapplied to existing deployments without resetting generation history",()=>{
  const sql = new DatabaseSync(":memory:");
  try {
    sql.exec(`CREATE TABLE vibe_generations (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ip_hash TEXT, user_hash TEXT, created_at TEXT DEFAULT (datetime('now'))
    ); INSERT INTO vibe_generations (ip_hash,user_hash) VALUES ('existing-ip','existing-user');`);
    sql.exec(schema);
    sql.exec(schema);
    assert.equal(sql.prepare("SELECT user_hash FROM vibe_generations WHERE id=1").get().user_hash,"existing-user");
    assert.equal(sql.prepare("SELECT COUNT(*) AS n FROM submission_attempts").get().n,0);
    assert.equal(sql.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE name IN (?,?)")
      .get("idx_vibe_generations_created","idx_submission_attempts_created").n,2);
  } finally { sql.close(); }
});

test("public submission stores safe private keys and preserves metadata through reviewed publication",async t=>{
  const f = fixture(t);
  const { id } = await json(await f.submit(form({filename:"unsafe/path.GLB",preview:"image.png"})),201);
  assert.equal(queue(f,id).author,fields.author);
  assert.match(queue(f,id).model_key,/^submissions\/[0-9a-f-]+\/model\.glb$/);
  await json(await f.request("/media/"+queue(f,id).model_key),404);
  await json(await f.request(api),401);
  const res = await f.request(api+"?limit=1",{admin:true});
  assert.equal(res.headers.get("Cache-Control"),"no-store");
  assert.equal((await json(res,200)).pagination.total,1);
  const media = await f.request(api+"/"+id+"/file/model",{admin:true});
  assert.deepEqual(Buffer.from(await media.arrayBuffer()),glb());
  await json(await f.review(id,"preview/approve"),200);
  const responses = await Promise.all([f.review(id,"approve"),f.review(id,"approve")]);
  assert.deepEqual(responses.map(r=>r.status).sort(),[200,409]);
  const approved = await responses.find(r=>r.ok).json();
  assert.equal(queue(f,id).object_id,approved.object_id);
  assert.equal(count(f,"objects"),1);
  assert.equal(f.assets.size,4);
  for (const [url,bytes] of [[approved.model_url,glb()],[approved.thumbnail_url,png]]) {
    const fetched = await f.request(new URL(url).pathname);
    assert.equal(fetched.status,200);
    assert.deepEqual(Buffer.from(await fetched.arrayBuffer()),bytes);
  }
  await json(await f.review(id,"preview/reject"),409);
  await json(await f.review(id,"reject"),409);
});

test("reject blocks publication before R2 cleanup and can be retried after storage failure",async t=>{
  const f = fixture(t);
  const { id } = await json(await f.submit(form({preview:"image.png"})),201);
  f.state.failDelete=true;
  await json(await f.review(id,"reject"),503);
  assert.equal(queue(f,id).status,"rejected");
  await json(await f.review(id,"approve"),409);
  f.state.failDelete=false;
  await json(await f.review(id,"reject"),200);
  assert.equal(f.assets.size,0);
  await json(await f.request(api+"/"+id,{method:"DELETE",admin:true}),200);
  assert.equal(count(f,"submissions"),0);
});

test("review invalidates publication if a reviewer changes photo status during the copy",async t=>{
  const f = fixture(t);
  const { id } = await json(await f.submit(form({preview:"image.png"})),201);
  await json(await f.review(id,"preview/approve"),200);
  f.state.onPut=async key=>{
    if (key.startsWith("models/")) await json(await f.review(id,"preview/reject"),200);
  };
  await json(await f.review(id,"approve"),409);
  assert.equal(count(f,"objects"),0);
  assert.equal(f.assets.size,2);
  f.state.onPut=null;
  assert.equal((await json(await f.review(id,"approve"),200)).thumbnail_url,"");
});

test("multipart source specs are validated and published only after approval",async t=>{
  const f = fixture(t);
  const submission = form();
  submission.set("source_spec","[]");
  assert.match((await json(await f.submit(submission),400)).error,/source_spec/);
  const spec = {version:2,name:"Fixture",parts:[{type:"box"}]};
  submission.set("source_spec",JSON.stringify(spec));
  submission.append("source_spec",JSON.stringify(spec));
  assert.match((await json(await f.submit(submission),400)).error,/duplicate source_spec/);
  submission.set("source_spec",JSON.stringify(spec));
  const { id } = await json(await f.submit(submission),201);
  assert.equal(count(f,"objects"),0);
  const { object_id } = await json(await f.review(id,"approve"),200);
  const object = await json(await f.request("/api/v1/objects/"+object_id),200);
  assert.deepEqual(JSON.parse(object.source_spec),spec);
});

test("API rolls back partial R2 writes and failed D1 upload/publication without dropping pending media",async t=>{
  const f = fixture(t);
  f.state.failPut=2;
  await json(await f.submit(form({preview:"image.png"})),503);
  assert.equal(f.assets.size,0);
  f.state.failInsert=true;
  await json(await f.submit(form({preview:"image.png"})),503);
  assert.equal(f.assets.size,0);
  assert.equal(count(f,"submissions"),0);
  f.state.failInsert=false;
  const { id } = await json(await f.submit(form({preview:"image.png"})),201);
  f.state.failPublish=true;
  await json(await f.review(id,"approve"),503);
  assert.equal(count(f,"objects"),0);
  assert.equal(queue(f,id).status,"pending");
  assert.equal(f.assets.size,2);
});

test("rejects invalid GLBs, deceptive file types, metadata and oversize requests before R2 writes",async t=>{
  const f = fixture(t);
  const version=glb(), length=glb();
  version.writeUInt32LE(1,4);
  length.writeUInt32LE(24,8);
  for (const model of [Buffer.from("invalid magic"),version,length,glb({asset:{version:"2.0"},buffers:[{uri:"external.bin"}]})])
    assert.match((await json(await f.submit(form({model})),400)).error,/GLB v2/);
  for (const fdata of [
    form({filename:"bad.zip"}),form({type:"text/html"}),form({preview:"image.jpg"}),
    form({metadata:{...fields,name:"x".repeat(201)}}),form({metadata:{...fields,category:"furniture"}}),
    form({metadata:{...fields,licence:"invalid"}}),
  ]) await json(await f.submit(fdata),400);
  await json(await f.submit(form({model:Buffer.alloc(20*1024*1024+1)})),413);
  const body = new ReadableStream({
    start(controller) {
      for (let i=0;i<26;i++) controller.enqueue(new Uint8Array(1024*1024));
      controller.close();
    },
  });
  await json(await f.request(api,{method:"POST",body,duplex:"half",headers:{"Content-Type":"multipart/form-data; boundary=example"}}),413);
  assert.equal(f.assets.size,0);
  assert.equal(count(f,"submissions"),0);
});

test("rejects unauthorized/cross-origin reviews and uses an atomic quota across REST and remote MCP",async t=>{
  const f = fixture(t);
  const mcp = (args,headers) => f.request("/mcp",{method:"POST",headers,body:JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/call",
    params:{name:"upload_submission",arguments:{...fields,...args}}})});
  await json(await f.submit(form(),{Origin:"https://other.example"}),403);
  await json(await f.submit(form(),{Authorization:"Bearer invalid"}),401);
  await json(await f.review(1,"approve",{admin:false,headers:{Cookie:"admin=test-admin-token"}}),401);
  await json(await f.review(1,"approve",{headers:{Origin:"https://other.example"}}),403);
  const headers={"CF-Connecting-IP":"shared-test"};
  const remote = await json(await mcp({glb_base64:glb().toString("base64")},headers),200);
  assert.equal(JSON.parse(remote.result.content[0].text).status,"pending");
  const submissions = await Promise.all(Array.from({length:6},()=>f.submit(form(),headers)));
  assert.deepEqual(submissions.map(r=>r.status).sort(),[201,201,201,201,429,429]);
  assert.equal(count(f,"submissions"),5);
  const blocked = await json(await mcp({glb_url:"https://outside.example/test.glb"}),200);
  assert.match(blocked.result.content[0].text,/allowed HTTPS asset origin/);
});

test("Authgear JWTs bind to the app and separate approved creators from verified reviewers",async t=>{
  const f = fixture(t);
  const issuer = "https://issuer.example", client = "catalog-client";
  Object.assign(f.env,{AUTHGEAR_ISSUER:issuer,AUTHGEAR_CLIENT_ID:client,ADMIN_EMAILS:"reviewer@example.test"});
  const keys = await crypto.subtle.generateKey({name:"RSASSA-PKCS1-v1_5",modulusLength:2048,
    publicExponent:new Uint8Array([1,0,1]),hash:"SHA-256"},true,["sign","verify"]);
  const jwk = await crypto.subtle.exportKey("jwk",keys.publicKey);
  t.mock.method(globalThis,"fetch",async url=>{
    if (url===issuer+"/oauth2/jwks") return Response.json({keys:[{...jwk,kid:"test-key"}]});
    return new Response(null,{status:404});
  });
  const now = Math.floor(Date.now()/1000);
  const claims = {iss:issuer,aud:client,exp:now+600,sub:"creator",name:"Verified creator",email:"creator@example.test",email_verified:true};
  async function auth(overrides) {
    const encode = value=>Buffer.from(JSON.stringify(value)).toString("base64url");
    const signed = encode({alg:"RS256",kid:"test-key"})+"."+encode({...claims,...overrides});
    const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5",keys.privateKey,Buffer.from(signed));
    return {Authorization:"Bearer "+signed+"."+Buffer.from(sig).toString("base64url")};
  }
  for (const override of [{aud:issuer},{exp:"invalid"},{exp:now-1},{iss:"https://other-issuer.example"},{sub:undefined}])
    await json(await f.submit(form(),await auth(override)),401);
  const creator = await auth({aud:issuer,client_id:client});
  await json(await f.submit(form(),creator),403);
  f.sql.prepare("UPDATE members SET status='approved' WHERE sub=?").run("creator");
  const { id } = await json(await f.submit(form(),creator),201);
  assert.equal(queue(f,id).author,"Verified creator");
  await json(await f.review(id,"approve",{headers:creator}),401);
  await json(await f.review(id,"approve",{headers:await auth({email:"reviewer@example.test",email_verified:undefined})}),401);
  await json(await f.review(id,"approve",{headers:await auth({email:"reviewer@example.test",sub:"reviewer"})}),200);
  const vibe = (prompt)=>f.request("/api/v1/vibe",{method:"POST",headers:creator,body:JSON.stringify({prompt})});
  const critique = (headers=creator)=>f.request("/api/v1/vibe/critique",{method:"POST",headers,body:JSON.stringify({
    spec:{parts:[{shape:"box"}]},image:"data:image/jpeg;base64,/9j/AAAA",
  })});
  await json(await vibe("x".repeat(301)),400);
  await json(await vibe("Make a street sign"),502);
  await json(await critique({...creator,Origin:"https://other.example"}),403);
  await json(await critique(),502);
  assert.equal(count(f,"vibe_generations"),0);

  const hash = async value=>Buffer.from(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value))).toString("hex");
  const sharedIp = "shared-network";
  const networkHash = await hash(sharedIp), creatorHash = await hash("creator");
  const generation = f.sql.prepare("INSERT INTO vibe_generations (ip_hash,user_hash) VALUES (?,?)");
  for (let i=0;i<20;i++) generation.run(networkHash,creatorHash);
  await json(await vibe("Make a street sign"),429);
  await json(await critique(),429);
  const attempt = f.sql.prepare("INSERT INTO submission_attempts (ip_hash,user_hash) VALUES (?,?)");
  f.sql.exec("DELETE FROM submission_attempts");
  for (const user of ["one","two","three"]) attempt.run(networkHash,await hash(user));
  for (const ip of ["old-one","old-two"]) attempt.run(await hash(ip),creatorHash);
  await json(await f.submit(form(),{...creator,"CF-Connecting-IP":sharedIp}),201);
  await json(await f.submit(form(),{...creator,"CF-Connecting-IP":sharedIp}),201);
  await json(await f.submit(form(),{"CF-Connecting-IP":sharedIp}),429);
  await json(await f.submit(form(),creator),201);
  await json(await f.submit(form(),creator),429);
});

test("published metadata is escaped in rendered pages; creator points at same-origin APIs",async t=>{
  const f = fixture(t);
  const { id } = await json(await f.submit(),201);
  const { object_id } = await json(await f.review(id,"approve"),200);
  const env = { SITE_ORIGIN:origin, API:{ fetch:(req)=>f.request(new URL(typeof req==="string"?req:req.url).pathname) } };
  const page = await (await Web.fetch(new Request(origin+"/?object="+object_id),env)).text();
  assert.match(page,/Example &lt;model&gt;/);
  assert.ok(!page.includes(fields.name));
  const creator = await (await Web.fetch(new Request(origin+"/create"),env)).text();
  assert.match(creator,/const VIBE_API = "\/api\/v1\/vibe"/);
  assert.match(creator,/const SUBMIT_API = "\/api\/v1\/submissions"/);
});

test("remote MCP accepts mixed-case GLB media types with parameters",async t=>{
  const f = fixture(t);
  const glbUrl = origin+"/fixtures/model.glb";
  const upstream = t.mock.method(globalThis,"fetch",async url=>{
    assert.equal(String(url),glbUrl);
    return new Response(glb(),{headers:{"Content-Type":"Model/GLTF-Binary; example=1"}});
  });
  const reply = await json(await f.request("/mcp",{method:"POST",body:JSON.stringify({
    jsonrpc:"2.0",id:1,method:"tools/call",params:{name:"upload_submission",arguments:{...fields,glb_url:glbUrl}}
  })}),200);
  assert.equal(upstream.mock.callCount(),1);
  assert.notEqual(reply.result.isError,true,reply.result.content[0].text);
  assert.equal(JSON.parse(reply.result.content[0].text).status,"pending");
});

test("stdio MCP accepts mixed-case GLB media types and names PNG previews correctly",async t=>{
  const f = fixture(t);
  const server = createServer(async(req,res)=>{
    try {
      const response = await f.request(req.url,{method:req.method,body:req,duplex:"half",headers:{"Content-Type":req.headers["content-type"]}});
      res.writeHead(response.status,{"Content-Type":"application/json"});
      res.end(await response.text());
    } catch { res.writeHead(500).end(); }
  });
  server.listen(0,"127.0.0.1");
  await once(server,"listening");
  t.after(()=>{ server.close(); });
  const glbUrl = origin+"/fixtures/model.glb";
  const preload = `const fetchOriginal = globalThis.fetch;
    globalThis.fetch = (url, options) => String(url) === ${JSON.stringify(glbUrl)}
      ? Promise.resolve(new Response(Buffer.from(${JSON.stringify(glb().toString("base64"))},"base64"),
        {headers:{"Content-Type":"Application/Octet-Stream; example=1"}}))
      : fetchOriginal(url, options);`;
  const child = spawn(process.execPath,["--import","data:text/javascript,"+encodeURIComponent(preload),new URL("../mcp/index.mjs",import.meta.url).pathname],{
    env:{...process.env, HK3D_API_BASE:"http://127.0.0.1:"+server.address().port,HK3D_SUBMISSION_ASSET_ORIGINS:origin},stdio:["pipe","pipe","inherit"]
  });
  t.after(()=>{ child.kill(); });
  const rl = createInterface({ input:child.stdout });
  for (const source of [{glb_base64:glb().toString("base64")},{glb_url:glbUrl}]) {
    const reply = once(rl,"line");
    child.stdin.write(JSON.stringify({jsonrpc:"2.0",id:1,method:"tools/call",params:{name:"upload_submission",
      arguments:{...fields,...source,preview_base64:png.toString("base64")}}})+"\n");
    const { result } = JSON.parse((await reply)[0]);
    assert.notEqual(result.isError,true,result.content[0].text);
    const { id } = JSON.parse(result.content[0].text);
    const { preview_key } = queue(f,id);
    assert.match(preview_key,/\.png$/);
    assert.deepEqual(f.assets.get(preview_key).bytes,png);
  }
  child.stdin.end();
});
