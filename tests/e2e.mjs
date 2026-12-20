import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, readFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { resolve } from "node:path";

const origin = new URL(process.env.HK3D_BASE_URL || "https://hk3d.johnny-co.tech").origin;
const canonical = process.env.HK3D_CANONICAL_ORIGIN || origin;
const admin = process.env.HK3D_ADMIN_TOKEN;
const playwright = process.env.HK3D_PLAYWRIGHT_MODULE;
const linkedId = process.env.HK3D_LINKED_OBJECT_ID;
const api = "/api/v1";
const missing = 9007199254740991;
let rpcId = 0;

async function request(path, status, { json, token, ...options } = {}) {
  const headers = new Headers(options.headers);
  if (json !== undefined) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", "Bearer " + token);
  const response = await fetch(new URL(path, origin), {
    redirect: "manual", signal: AbortSignal.timeout(40_000), ...options, headers,
    body: json === undefined ? options.body : JSON.stringify(json),
  });
  assert.equal(response.status, status, `${options.method || "GET"} ${path}: ${response.status === status ? "" : (await response.text()).slice(0, 400)}`);
  return response;
}
const data = async (...args) => (await request(...args)).json();
const post = (json, token) => ({ method: "POST", json, token });

async function rpc(method, params, status = 200) {
  const id = ++rpcId;
  const r = await data("/mcp", status, {
    ...post({ jsonrpc: "2.0", id, method, params }),
    headers: { Accept: "application/json, text/event-stream", "MCP-Protocol-Version": "2025-03-26" },
  });
  assert.equal(r.jsonrpc, "2.0");
  assert.equal(r.id, id);
  return r;
}
async function tool(name, args, error) {
  const { result } = await rpc("tools/call", { name, arguments: args });
  if (error) {
    assert.equal(result.isError, true, name);
    assert.match(result.content[0].text, error);
  } else {
    assert.notEqual(result.isError, true, `${name}: ${result.content[0].text}`);
    return JSON.parse(result.content[0].text);
  }
}

test("site pages, locale, sitemap, robots and redirects", async () => {
  for (const route of ["/", "/index.html", "/admin", "/submit", "/create", "/vibe?lang=en", "/api-docs", "/connect", "/temple", "/metro-sim", "/terms", "/privacy", "/?lang=zh-Hant", "/terms?lang=zh-Hans"]) {
    const r = await request(route, 200);
    assert.match(r.headers.get("content-type"), /text\/html/);
    const html = await r.text();
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.ok(!/hk-3d-objects-(web|api)\.taigu3103\.workers\.dev/.test(html), `${route} links to the previous deployment`);
    if (route.includes("?lang=")) assert.ok(html.includes(`<html lang="${route.split("=")[1]}">`));
  }
  const robots = await (await request("/robots.txt", 200)).text();
  assert.ok(robots.includes(canonical + "/sitemap.xml"));
  assert.match(robots, /^Disallow: \/vibe$/m);
  assert.match((await request("/vibe", 200)).headers.get("x-robots-tag"), /noindex/);
  const sitemap = await (await request("/sitemap.xml", 200)).text();
  assert.ok(sitemap.includes(`<loc>${canonical}/</loc>`));
  assert.equal((await request("/mtr-sim", 302)).headers.get("location"), origin + "/metro-sim?v=metro2");
  const go = await request("/go/direct/home", 302, { headers: { "User-Agent": "e2e-crawler" } });
  assert.equal(new URL(go.headers.get("location")).searchParams.get("utm_source"), "direct");
  await request("/go/invalid", 404);
  await request("/not-a-page", 404);
});

test("live catalog SEO covers every object and category in all three languages", async () => {
  const { objects } = await data("/api/objects", 200);
  assert.ok(objects.length >= 201, "production catalog is populated");
  const sitemap = await request("/sitemap.xml", 200);
  assert.match(sitemap.headers.get("cache-control"), /public.*s-maxage/);
  const xml = await sitemap.text();
  const locations = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc));
  const categories = [...new Set(objects.map(object => object.category).filter(Boolean))];
  for (const path of ["/", ...objects.map(object => "/objects/" + object.id), ...categories.map(category => "/category/" + encodeURIComponent(category))]) {
    for (const suffix of ["", "?lang=zh-Hant", "?lang=zh-Hans"]) {
      assert.ok(locations.has(canonical + path + suffix), "missing sitemap entry: " + path + suffix);
    }
  }
  assert.doesNotMatch(xml, /workers\.dev|\?object=/);

  const object = objects.find(object => object.thumbnail_url && object.category);
  const path = "/objects/" + object.id;
  for (const [lang, suffix] of [["en", ""], ["zh-Hant", "?lang=zh-Hant"], ["zh-Hans", "?lang=zh-Hans"]]) {
    const page = await request(path + suffix, 200);
    assert.match(page.headers.get("cache-control"), /public.*s-maxage/);
    const html = await page.text();
    assert.ok(html.includes('<html lang="' + lang + '">'));
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + path + suffix + '">'));
    assert.ok(html.includes('<meta property="og:url" content="' + canonical + path + suffix + '">'));
    assert.match(html, /<h1>[^<]+<\/h1>/);
    assert.match(html, /"@type":"3DModel"/);
    assert.match(html, /"@type":"BreadcrumbList"/);
    for (const [alternateLang, alternate] of [["en", ""], ["zh-Hant", "?lang=zh-Hant"], ["zh-Hans", "?lang=zh-Hans"], ["x-default", ""]]) {
      assert.ok(html.includes('hreflang="' + alternateLang + '" href="' + canonical + path + alternate + '"'));
    }
    const image = html.match(/<meta property="og:image" content="([^"]+)">/)[1];
    assert.equal(new URL(image).origin, canonical);
    assert.equal(new URL(image).pathname, new URL(object.thumbnail_url).pathname);
    assert.ok(html.includes('<meta name="twitter:image" content="' + image + '">'));
    if (!suffix) {
      const preview = new URL(image.replaceAll("&amp;", "&"));
      const asset = await request(preview.pathname + preview.search, 200, { method: "HEAD", redirect: "follow" });
      assert.match(asset.headers.get("content-type"), /^image\//);
      if (asset.redirected) {
        assert.equal(asset.url, object.thumbnail_url);
        const redirect = await request(preview.pathname + preview.search, 302, { method: "HEAD" });
        assert.match(redirect.headers.get("cache-control"), /public.*max-age/);
      } else assert.match(asset.headers.get("cache-control"), /public.*max-age/);
    }
  }
  const legacy = await (await request("/?object=" + object.id + "&lang=zh-Hant", 200)).text();
  assert.ok(legacy.includes('<link rel="canonical" href="' + canonical + path + '?lang=zh-Hant">'));
  const category = await (await request("/category/" + encodeURIComponent(object.category), 200)).text();
  assert.match(category, /"@type":"ItemList"/);
  assert.ok(category.includes('<a href="' + path + '">'));
  assert.match(await (await request("/", 200)).text(), /"@type":"Dataset"/);
  await request("/objects/" + missing, 404);
  await request("/category/does-not-exist", 404);
});

test("creator resolves a zero coin count to zero parts", async () => {
  const html = await (await request("/create", 200)).text();
  const resolve = html.match(/^function resolveSpec\(spec\)\{[\s\S]*?^\}/m)?.[0];
  assert.ok(resolve);
  const evaluate = runInNewContext(resolve + "\nresolveSpec", { clamp: (value, min, max) => Math.max(min, Math.min(max, value)) });
  const spec = { parameters: [{ key: "coin_count", value: 0 }], parts: [{ repeat: { count_param: "coin_count" } }] };
  assert.equal(evaluate(spec).length, 0);
});

test("vibe serves the studio title in each locale", async () => {
  for(const [locale,title] of [
    ["en","Design a Hong Kong object"],
    ["zh-Hant","設計你的香港物件"],
    ["zh-Hans","设计你的香港物件"],
  ]){
    const html=await (await request("/vibe?lang="+locale,200)).text();
    assert.ok(html.includes("<title>"+title+" · HK3D</title>"));
  }
});

const vibeSpec = {
  name: "Kowloon night sign", name_zh: "九龍招牌", category: "street",
  parameters: [{key:"height", type:"number", label:"高度", label_en:"Height", value:2, min:1, max:4, step:0.1}],
  parts: [
    {id:"base",name:"Base",shape:"extrude",size:[1.2,0.2,0.6],pos:[0,0.1,0],color:"#83583c",material:"wood"},
    {id:"pole",name:"Pole",shape:"lathe",size:[0.3,1.1,0.3],pos:[0,0.6,0],color:"#eeeeee",material:"chrome"},
    {id:"main-sign",name:"Main sign",shape:"rounded_box",size:[1.8,0.9,0.16],pos:[0,2,0],color:"#fa418c",material:"neon",label:"九龍",
      bindings:[{target:"pos.1",param:"height"}]},
    {id:"glass-top",name:"Glass canopy",shape:"capsule",size:[1.4,0.15,0.4],pos:[0,2.4,0],color:"#a4edff",material:"glass"},
    {id:"curve",name:"Tube",shape:"tube",size:[0.3,0.6,0.25],pos:[0.5,1.45,0.1],color:"#a4edff",material:"neon",profile:[[-0.7,-0.5,0],[0.6,0.4,0.35]]},
  ],
};

test("vibe served fallback recognizes explicit decimal parameters and generated part names", async () => {
  const html=await (await request("/vibe?lang=en",200)).text();
  const pure=html.match(/\/\*PURE-START\*\/([\s\S]*?)\/\*PURE-END\*\//)?.[1];
  assert.ok(pure);
  const {localGenerate,validateSpec,applyParamEdit}=runInNewContext(pure+"\n({localGenerate,validateSpec,applyParamEdit})",{structuredClone});
  const chest=validateSpec(localGenerate("Treasure chest")).spec;
  const edited=applyParamEdit(chest,"lid_angle 60.5");
  assert.equal(edited.spec.parameters.find(p=>p.key==="lid_angle").value,60.5);
  const scaled=applyParamEdit(chest,"overall_scale .5");
  assert.equal(scaled.spec.parameters.find(p=>p.key==="overall_scale").value,0.5);
  assert.match(html,/return \/\^part-\\d\+\$\//);
});

test("vibe discards abandoned, mismatched, and expired sign-in drafts", async () => {
  const html=await (await request("/vibe?lang=en",200)).text();
  const code=html.slice(html.indexOf("const STUDIO_DRAFT_KEY="),html.indexOf("function restore(state,"));
  const storage=entries=>{
    const items=new Map(entries);
    return {getItem:key=>items.get(key)??null,removeItem:key=>items.delete(key)};
  };
  const draftKey="hk3d-vibe-signin-draft",returnKey="hk3d-vibe-signin-return";
  for(const [nonce,savedAt] of [[null,Date.now()],["another-login",Date.now()],["draft-login",Date.now()-16*60*1000]]){
    const draft=JSON.stringify({ret:"/vibe?lang=en",nonce:"draft-login",savedAt,current:{spec:vibeSpec}});
    const sessionStorage=storage([[draftKey,draft],[returnKey,nonce]]);
    const localStorage=storage([[draftKey,draft]]);
    const result=runInNewContext(code+"\nreadStudioDraft()",{
      sessionStorage,localStorage,authToken:()=>"signed-in",
      location:{pathname:"/vibe",search:"?lang=en"},
      validateSpec:()=>assert.fail("A rejected draft must not be read"),
    });
    assert.equal(result,null);
    assert.equal(sessionStorage.getItem(draftKey),null);
    assert.equal(sessionStorage.getItem(returnKey),null);
    assert.equal(localStorage.getItem(draftKey),null);
  }
});

test("vibe keeps the pending draft and its original expiry on an automatic sign-in retry", async () => {
  const html=await (await request("/admin",200)).text();
  const code=html.slice(html.indexOf("const AUTHGEAR_ISSUER="),html.indexOf("async function refreshProfile()"))
    .replace(/const AUTHGEAR_ISSUER=[^;]+;/,'const AUTHGEAR_ISSUER="https://auth.example.test";')
    .replace(/const AUTHGEAR_CLIENT_ID=[^;]+;/,'const AUTHGEAR_CLIENT_ID="test-client";');
  const storage=entries=>{
    const items=new Map(entries);
    return {
      getItem:key=>items.get(key)??null,setItem:(key,value)=>items.set(key,value),removeItem:key=>items.delete(key),
    };
  };
  const draftKey="hk3d-vibe-signin-draft";
  const draft={ret:"/vibe?lang=en",nonce:"original-state",savedAt:Date.now()-60_000,current:{spec:vibeSpec}};
  const sessionStorage=storage([
    [draftKey,JSON.stringify(draft)],["hk3d-auth-return",draft.ret],
    ["hk3d-pkce-state",draft.nonce],["hk3d-pkce-verifier","original-verifier"],
  ]);
  const localStorage=storage([]);
  const location={origin,pathname:"/admin",search:"?code=stale-code&state="+draft.nonce,href:origin+"/admin"};
  assert.equal(await runInNewContext(code+"\nauthgearHandleCallback()",{
    sessionStorage,localStorage,location,history:{replaceState(){}},
    URLSearchParams,crypto,TextEncoder,btoa,
    fetch:async url=>{
      assert.match(url,/\/oauth2\/token$/);
      return Response.json({error:"invalid_grant"},{status:400});
    },
  }),true);
  const retry=new URL(location.href);
  assert.equal(retry.pathname,"/oauth2/authorize");
  const state=retry.searchParams.get("state");
  assert.ok(state);
  assert.notEqual(state,draft.nonce);
  assert.equal(sessionStorage.getItem("hk3d-pkce-state"),state);
  assert.equal(sessionStorage.getItem("hk3d-auth-return"),draft.ret);
  assert.deepEqual(JSON.parse(sessionStorage.getItem(draftKey)),{...draft,nonce:state});
  assert.equal(localStorage.getItem(draftKey),null);
});

test("vibe Workers AI fallback, sanitization and constrained visual fixes", async () => {
  const src=await readFile(new URL("../api/worker.js",import.meta.url),"utf8");
  const code=src.slice(src.indexOf("const VIBE_SHAPES"),src.indexOf("export default class"));
  const { vibeGenerate,vibeCritique,readVibeBody,resolveSpec }=runInNewContext(code+"\n({vibeGenerate,vibeCritique,readVibeBody,resolveSpec})",{
    CATEGORIES:["street"], structuredClone, TextDecoder,
  });
  const called=[];
  const image="data:image/jpeg;base64,/9j/AAAA";
  const env={AI:{run(model,input){
    called.push({model,input});
    if(called.length===1) throw new Error("primary unavailable");
    if(called.length===2) return {response:JSON.stringify(vibeSpec)};
    return {choices:[{message:{content:JSON.stringify({note:"Lowered the floating sign.",patches:[
      {id:"unknown",pos:[1,1,1]},{id:"main-sign",pos:[0,1.4,0],material:"glass",color:"#ffffff"},
    ]})}}]};
  }}};
  const generated=await vibeGenerate(env,"A Kowloon night sign",null,"en","create");
  assert.match(called[0].model,/llama-4-scout/);
  assert.match(generated.model,/llama-3.1-8b/);
  assert.equal(generated.spec.parts[4].profile[1][2],0.35);
  const result=await vibeCritique(env,"A Kowloon night sign",generated.spec,image,"en");
  assert.match(result.model,/llama-4-scout/);
  assert.equal(called[2].input.messages[0].content[1].image_url.url,image);
  assert.equal(result.changed,true);
  assert.equal(resolveSpec(result.spec)[2].pos[1],1.4);
  assert.equal(result.spec.parts[2].bindings[0].param,"height");
  assert.equal(result.spec.parts[2].bindings[0].scale,1);
  const resized=structuredClone(result.spec);
  resized.parameters.find(p=>p.key==="height").value=3;
  assert.equal(resolveSpec(resized)[2].pos[1],2.4);
  assert.equal(result.spec.parts[2].material,"neon");
  assert.equal(result.spec.parts.length,5);
  assert.equal(generated.spec.parts[2].pos[1],2);
  const streamed=new Request("https://example.test/",{method:"POST",body:new ReadableStream({start(controller){
    controller.enqueue(new TextEncoder().encode("a".repeat(100)));controller.close();
  }}),duplex:"half"});
  assert.equal((await readVibeBody(streamed,50)).status,413);
});

test("vibe critique route protects member rendering and exposes its contract", async () => {
  const route=api+"/vibe/critique";
  const schema=await data("/openapi.json",200);
  assert.ok(schema.paths[route]);
  assert.equal((await data(route,401,post({spec:vibeSpec}))).error,"login_required");
  await request(route,405);
});

const member=process.env.HK3D_MEMBER_TOKEN;
async function openChromium(){
  const { chromium }=await import(playwright);
  const args=["--enable-unsafe-swiftshader"];
  if(process.env.HK3D_CHROME_RESOLVER_RULES) args.push("--host-resolver-rules="+process.env.HK3D_CHROME_RESOLVER_RULES);
  return chromium.launch({executablePath:process.env.HK3D_CHROME||undefined,args});
}
async function signInFixture(page,token){
  await page.addInitScript(value=>{
    localStorage.setItem("hk3d-admin-kind","authgear");
    localStorage.setItem("hk3d-access",value);
    localStorage.setItem("hk3d-user",JSON.stringify({name:"Studio E2E"}));
  },token);
}
async function downloadVibe(page){
  const pending=page.waitForEvent("download");
  await page.locator("#downloadBtn").click();
  const download=await pending;
  assert.match(download.suggestedFilename(),/\.glb$/);
  const file=await readFile(await download.path());
  assert.equal(file.subarray(0,4).toString(),"glTF");
  assert.equal(file.readUInt32LE(8),file.length);
  const gltf=JSON.parse(file.subarray(20,20+file.readUInt32LE(12)).toString());
  return gltf;
}

test("vibe browser studio on desktop and mobile with stubbed member AI and upload",{
  skip:!playwright && "Set HK3D_PLAYWRIGHT_MODULE to a Playwright module path",timeout:120_000,
},async()=>{
  const chrome=await openChromium();
  const shots=resolve(process.env.HK3D_VIBE_SCREENSHOTS || "artifacts");
  await mkdir(shots,{recursive:true});
  try{
    const page=await chrome.newPage({viewport:{width:1440,height:960}});
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    const studioUrl=origin+"/vibe?lang=en";
    await page.route(studioUrl,async route=>{
      const response=await route.fetch();
      const html=(await response.text())
        .replace(/const AUTHGEAR_ISSUER=[^;]+;/,"const AUTHGEAR_ISSUER="+JSON.stringify(origin+"/test-auth")+";")
        .replace(/const AUTHGEAR_CLIENT_ID=[^;]+;/,'const AUTHGEAR_CLIENT_ID="test-client";');
      await route.fulfill({response,body:html});
    });
    assert.equal((await page.goto(studioUrl)).status(),200);
    await page.locator("#view canvas").waitFor();
    await page.locator("#reviewBtn").click();
    await page.locator("#gateTitle").waitFor();
    await page.locator("#gateClose").click();
    await page.getByRole("button",{name:"Neon shop sign",exact:true}).click();
    assert.match(await page.locator("#badge").textContent(),/Neon shop sign/);
    await page.locator("#view canvas").click({position:{x:500,y:250}});
    await page.locator("#partList [aria-pressed=true]").waitFor();
    await page.locator("#part-material").selectOption("glass");
    await page.locator("#part-size-0").fill("2.7");
    await page.locator("#part-size-0").press("Tab");
    assert.equal(await page.locator("#part-size-0").inputValue(),"2.7");
    await page.locator("#deletePart").click();
    assert.equal(await page.locator("#partList .part").count(),6);
    await page.locator("#undoBtn").click();
    assert.equal(await page.locator("#partList .part").count(),7);
    await page.locator("#redoBtn").click();
    assert.equal(await page.locator("#partList .part").count(),6);
    await page.locator("#shape").selectOption("tube");
    await page.locator("#addPart").click();
    assert.equal(await page.locator("#partList .part").count(),7);
    await page.locator("#part-color").evaluate(input=>{
      input.value="#abcdef";input.dispatchEvent(new Event("change",{bubbles:true}));
    });
    assert.equal(await page.locator("#part-color").inputValue(),"#abcdef");

    await page.locator("#undoBtn").click();
    await page.locator("#prompt").fill("Keep this draft");
    await page.locator("#mode").selectOption("edit");
    await page.locator("#reviewBtn").click();
    await page.locator("#gateAgree").check();
    const token="e2e."+Buffer.from(JSON.stringify({exp:Math.floor(Date.now()/1000)+300})).toString("base64url")+".fixture";
    await page.route("**/test-auth/oauth2/token",route=>route.fulfill({json:{access_token:token}}));
    await page.route("**/oauth2/userinfo",route=>route.fulfill({json:{name:"Studio E2E"}}));
    await page.route(/\/api\/(?:members\/register|welcome)$/,route=>route.fulfill({json:{status:"approved"}}));
    await page.route("**/test-auth/oauth2/authorize?*",async route=>{
      const params=new URL(route.request().url()).searchParams;
      assert.equal(params.get("redirect_uri"),origin+"/admin");
      const callback=new URL("/admin",origin);
      callback.search=new URLSearchParams({code:"draft-e2e",state:params.get("state")});
      await route.fulfill({status:302,headers:{Location:callback.href}});
    });
    const exchange=page.waitForResponse("**/test-auth/oauth2/token");
    await page.locator("#gateLogin").click();
    assert.equal((await exchange).status(),200);
    await page.waitForURL(studioUrl,{waitUntil:"load"});
    await page.locator("#view canvas").waitFor();
    assert.match(await page.locator("#badge").textContent(),/Neon shop sign/);
    assert.equal(await page.locator("#partList .part").count(),7);
    assert.equal(await page.locator("#prompt").inputValue(),"Keep this draft");
    assert.equal(await page.locator("#mode").inputValue(),"edit");
    assert.equal(await page.locator("#undoBtn").isEnabled(),true);
    await page.locator("#redoBtn").click();
    assert.equal(await page.locator("#part-color").inputValue(),"#abcdef");
    assert.deepEqual(await page.evaluate(()=>[
      sessionStorage.getItem("hk3d-vibe-signin-draft"),
      sessionStorage.getItem("hk3d-vibe-signin-return"),
      localStorage.getItem("hk3d-vibe-signin-draft"),
    ]),[null,null,null]);

    const captured=[];
    let generated=0, submitted=false;
    await page.route("**/api/v1/vibe",async route=>{
      ++generated;
      assert.equal(route.request().postDataJSON().prompt,"Kowloon sign");
      await route.fulfill({json:{ok:true,spec:vibeSpec,model:"fixture-text"}});
    });
    await page.route("**/api/v1/vibe/critique",async route=>{
      const body=route.request().postDataJSON();
      captured.push(body);
      if(captured.length===1){
        const spec=structuredClone(body.spec);
        spec.parts[2].bindings[0].offset=1.45-2;
        spec.parts[3].pos[1]=1.975;
        await route.fulfill({json:{ok:true,spec,changed:true,note:"Lowered the sign."}});
      }else if(captured.length===2){
        await route.fulfill({json:{ok:true,spec:body.spec,changed:false,note:"Model now aligned."}});
      }else await route.fulfill({status:502,json:{error:"critique_failed"}});
    });
    await page.route("**/api/v1/submissions",async route=>{
      submitted=true;
      const form=new Response(route.request().postDataBuffer(),{headers:{"Content-Type":route.request().headers()["content-type"]}});
      const data=await form.formData();
      assert.equal(data.get("author"),null);
      assert.equal(data.get("website"),"");
      assert.equal(Buffer.from(await data.get("model").arrayBuffer()).subarray(0,4).toString(),"glTF");
      assert.equal(data.get("preview").type,"image/png");
      assert.deepEqual(JSON.parse(data.get("source_spec")),captured[1].spec);
      await route.fulfill({json:{ok:true,id:7}});
    });
    await page.locator("#prompt").fill("Kowloon sign");
    await page.locator("#mode").selectOption("create");
    await page.locator("#send").click();
    await page.getByText("Model now aligned.",{exact:false}).waitFor();
    assert.equal(generated,1);
    assert.equal(captured.length,2);
    for(const {image} of captured){
      assert.match(image,/^data:image\/jpeg;base64,\/9j\//);
      const distinct=await page.evaluate(async url=>{
        const image=new Image();image.src=url;await image.decode();
        if(image.width!==800||image.height!==400)return false;
        const canvas=document.createElement("canvas");canvas.width=800;canvas.height=400;
        const ctx=canvas.getContext("2d");ctx.drawImage(image,0,0);
        const front=ctx.getImageData(0,0,400,400).data;
        const angled=ctx.getImageData(400,0,400,400).data;
        return front.some((value,i)=>value!==angled[i]);
      },image);
      assert.equal(distinct,true);
    }
    assert.notEqual(captured[0].image,captured[1].image);
    assert.equal(2+captured[1].spec.parts[2].bindings[0].offset,1.45);
    await page.getByRole("button",{name:"Main sign",exact:true}).click();
    await page.screenshot({path:resolve(shots,"vibe-desktop.png"),fullPage:true});
    const gltf=await downloadVibe(page);
    const sign=gltf.nodes.find(n=>n.name==="main-sign");
    assert.equal(sign.translation?.[1]??sign.matrix?.[13],1.45);
    assert.ok(gltf.materials.some(m=>m.emissiveFactor?.some(v=>v>0)));
    assert.ok(gltf.materials.some(m=>m.alphaMode==="BLEND"));
    assert.ok(gltf.materials.some(m=>m.pbrMetallicRoughness.metallicFactor===0.95));
    assert.ok(gltf.materials.some(m=>m.pbrMetallicRoughness.baseColorTexture));
    await page.locator("#submitBtn").click();
    await page.getByRole("button",{name:"Send for review"}).click();
    await page.getByText("Submitted for review (#7)").waitFor();
    assert.equal(submitted,true);
    await page.locator("#closeBtn").click();
    await page.locator("#reviewBtn").click();
    await page.getByText("Review unavailable. Your model is unchanged.").waitFor();
    assert.deepEqual(errors,[]);

    const mobile=await chrome.newPage({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
    assert.equal((await mobile.goto(origin+"/vibe?lang=zh-Hans")).status(),200);
    await mobile.locator("#view canvas").waitFor();
    assert.equal(await mobile.title(),"设计你的香港物件 · HK3D");
    assert.equal(await mobile.locator("#badge").textContent(),"红色小巴牌 · 入门模型");
    for(const name of ["红色小巴牌","霓虹招牌","宝箱","鸡蛋仔摊","绿色电车","维他奶"]){
      await mobile.getByRole("button",{name,exact:true}).tap();
      assert.equal(await mobile.locator("#badge").textContent(),name+" · 入门模型");
    }
    await mobile.getByRole("button",{name:"EN",exact:true}).tap();
    assert.equal(await mobile.title(),"Design a Hong Kong object · HK3D");
    assert.equal(await mobile.locator("#badge").textContent(),"Vitasoy bottle · Starter model");
    await mobile.getByRole("button",{name:"繁體",exact:true}).tap();
    assert.equal(await mobile.title(),"設計你的香港物件 · HK3D");
    assert.equal(await mobile.locator("#badge").textContent(),"維他奶 · 入門模型");
    await mobile.getByRole("button",{name:"簡體",exact:true}).tap();
    assert.equal(await mobile.locator("#badge").textContent(),"维他奶 · 入门模型");
    await mobile.getByRole("button",{name:"霓虹招牌",exact:true}).tap();
    await mobile.getByRole("button",{name:"繁體",exact:true}).tap();
    assert.equal(await mobile.locator("html").getAttribute("lang"),"zh-Hant");
    assert.ok(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await mobile.screenshot({path:resolve(shots,"vibe-mobile.png"),fullPage:true});
    assert.ok((await downloadVibe(mobile)).meshes.length>=7);
  }finally{await chrome.close();}
});

test("vibe live approved-member generation, visual review and export",{
  skip:(!playwright||!member) && "Set HK3D_PLAYWRIGHT_MODULE and HK3D_MEMBER_TOKEN",timeout:230_000,
},async()=>{
  const chrome=await openChromium();
  try{
    const page=await chrome.newPage({viewport:{width:1280,height:900}});
    await signInFixture(page,member);
    await page.goto(origin+"/vibe?lang=en");
    await page.locator("#view canvas").waitFor();
    const generation=page.waitForResponse(r=>r.url()===origin+api+"/vibe",{timeout:60_000});
    const review=page.waitForResponse(r=>r.url()===origin+api+"/vibe/critique",{timeout:120_000});
    await page.locator("#prompt").fill("A compact blue Hong Kong tram stop sign with a chrome pole");
    await page.locator("#send").click();
    const draft=await generation;
    assert.equal(draft.status(),200);
    assert.ok((await draft.json()).spec.parts.length>1);
    const reviewed=await review;
    assert.equal(reviewed.status(),200);
    assert.ok((await reviewed.json()).model);
    await request(api+"/vibe/critique",400,post({spec:(await draft.json()).spec,image:"not-a-jpeg"},member));
    await page.locator("#downloadBtn").waitFor();
    assert.ok((await downloadVibe(page)).meshes.length>1);
  }finally{await chrome.close();}
});

test("REST discovery, CORS, public reads, validation and authorization", async () => {
  for (const route of ["/api", api]) assert.equal((await data(route, 200)).version, "v1");
  for (const route of ["/openapi.json", api + "/openapi.json"]) {
    const schema = await data(route, 200);
    assert.equal(schema.servers[0].url, canonical);
    assert.ok(schema.paths[api + "/objects"]);
  }
  assert.equal((await request(api + "/docs", 302)).headers.get("location"), canonical + "/api-docs");
  const cors = await request(api + "/objects", 204, { method: "OPTIONS", headers: {
    Origin: "https://example.org", "Access-Control-Request-Method": "POST",
    "Access-Control-Request-Headers": "authorization,content-type",
  } });
  assert.equal(cors.headers.get("access-control-allow-origin"), "*");
  assert.match(cors.headers.get("access-control-allow-headers"), /Authorization/i);
  const list = await request(api + "/objects?limit=1", 200);
  const catalog = await list.json();
  assert.equal(catalog.pagination.limit, 1);
  assert.equal(Number(list.headers.get("x-total-count")), catalog.pagination.total);
  assert.ok(catalog.objects.length <= 1);
  assert.ok(Array.isArray((await data("/api/objects", 200)).objects));
  assert.equal(await (await request(api + "/objects", 200, { method: "HEAD" })).text(), "");
  assert.ok(Array.isArray((await data(api + "/themes", 200)).themes));
  const search = await data(api + "/search?q=" + encodeURIComponent("茶餐廳"), 200);
  assert.ok(Array.isArray(search.objects));
  assert.ok(search.interpreted);
  for (const route of ["/objects?limit=0", "/objects?offset=-1", "/themes?limit=201", "/search", "/search?q=taxi&offset=a"]) {
    assert.ok((await data(api + route, 400)).error);
  }
  for (const route of [`/objects/${missing}`, `/objects/${missing}/comments`, "/unknown"]) await request(api + route, 404);
  for (const [method, route] of [
    ["POST", "/objects"], ["PATCH", "/objects/1"], ["DELETE", "/objects/1"],
    ["POST", "/objects/1/files"], ["GET", "/objects/1/download"], ["POST", "/objects/1/comments"],
    ["DELETE", "/objects/1/comments/1"], ["GET", "/submissions"], ["POST", "/submissions/1/approve"],
    ["GET", "/members/me"], ["POST", "/members/register"], ["GET", "/admin/members"],
    ["POST", "/admin/members/1/approve"], ["POST", "/admin/members/1/reject"],
    ["GET", "/admin/attribution"], ["POST", "/attribution/click"], ["POST", "/welcome"], ["POST", "/vibe"],
  ]) await request(api + route, 401, { method });
  await request("/api/webhooks/authgear", 401, post({ type: "test" }));
  await request(api + "/themes", 405, post({}));
  await request(api + "/submissions", 400, { method: "POST", body: new FormData() });
  await request("/media/submissions/not-public.glb", 404);
  await request("/media/models/nonexistent.glb", 404);
});

test("remote MCP lifecycle and all seven tools (guest permissions)", async () => {
  const tools = ["add_comment", "get_object", "list_comments", "list_themes", "natural_search", "search_objects", "upload_submission"];
  assert.equal((await data("/mcp", 200)).endpoint, canonical + "/mcp");
  const init = await rpc("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "hk3d-e2e", version: "1" } });
  assert.equal(init.result.protocolVersion, "2025-03-26");
  assert.equal(init.result.serverInfo.name, "hk-3d-objects");
  await request("/mcp", 202, post({ jsonrpc: "2.0", method: "notifications/initialized" }));
  assert.deepEqual((await rpc("ping")).result, {});
  assert.deepEqual((await rpc("tools/list")).result.tools.map(x => x.name).sort(), tools);
  assert.equal((await rpc("missing-method")).error.code, -32601);
  assert.equal((await data("/mcp", 400, { method: "POST", body: "{" })).error.code, -32700);
  assert.ok(Array.isArray((await tool("search_objects", { limit: 1 })).objects));
  assert.ok(Array.isArray((await tool("natural_search", { q: "taxi" })).objects));
  assert.ok(Array.isArray((await tool("list_themes")).themes));
  await tool("get_object", { id: missing }, /not found/);
  await tool("list_comments", { object_id: missing }, /not found/);
  await tool("upload_submission", {}, /required/);
  await tool("add_comment", { object_id: 1, body: "not posted" }, /login_required/);
});

test("stdio MCP can initialize and query the live REST API", { timeout: 45_000 }, async t => {
  const child = spawn(process.execPath, [...process.execArgv.filter(arg => arg.startsWith("--import=")), "mcp/index.mjs"], {
    env: { ...process.env, HK3D_API_BASE: origin }, stdio: ["pipe", "pipe", "inherit"],
  });
  const exited = once(child, "exit");
  t.after(async () => { child.kill(); await exited; });
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  async function call(id, method, params) {
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    const { value } = await lines.next();
    const result = JSON.parse(value);
    assert.equal(result.id, id);
    assert.ok(result.result);
    return result.result;
  }
  assert.equal((await call(1, "initialize", {})).serverInfo.name, "hk-3d-objects");
  assert.ok((await call(2, "tools/list")).tools.some(x => x.name === "search_objects"));
  const result = await call(3, "tools/call", { name: "search_objects", arguments: { limit: 1 } });
  assert.ok(Array.isArray(JSON.parse(result.content[0].text).objects));
});

function fixtureGlb() {
  const json = Buffer.from(JSON.stringify({ asset: { version: "2.0" }, scene: 0, scenes: [{}] }));
  const size = (json.length + 3) & ~3;
  const glb = Buffer.alloc(20 + size, 0x20);
  glb.write("glTF");
  glb.writeUInt32LE(2, 4);
  glb.writeUInt32LE(glb.length, 8);
  glb.writeUInt32LE(size, 12);
  glb.write("JSON", 16);
  json.copy(glb, 20);
  return glb;
}
const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jD1kAAAAASUVORK5CYII=", "base64");

const sourceSpec = { version: 2, name: "Fixture", parts: [{ type: "box", name: "<test box>" }] };

test("browser model code panel, clipboard and locales", { skip: !playwright && "Set HK3D_PLAYWRIGHT_MODULE to exercise the browser", timeout: 90_000 }, async () => {
  const { objects } = await data("/api/objects", 200);
  const model = objects.find(x => !x.source_spec && /\.glb(?:[?#]|$)/i.test(x.model_url));
  assert.ok(model, "Expected a public non-parametric GLB to test");
  const modelUrl = new URL(model.model_url, origin).href;
  const { chromium } = await import(playwright);
  const browser = await chromium.launch({
    executablePath: process.env.HK3D_CHROME || undefined,
    args: process.env.HK3D_CHROME_RESOLVER_RULES ? ["--host-resolver-rules=" + process.env.HK3D_CHROME_RESOLVER_RULES] : [],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, permissions: ["clipboard-read", "clipboard-write"] });
    const dialog = page.getByRole("dialog", { name: "Show code" });
    const card = page.locator('#grid .card[data-object-id="' + model.id + '"]');
    const code = dialog.locator("pre code");
    const copy = dialog.getByRole("button", { name: "Copy", exact: true });
    const copied = dialog.getByRole("status").filter({ hasText: "Copied!" });
    await page.goto(origin + "/?lang=en", { waitUntil: "domcontentloaded" });
    assert.equal(await card.locator("h3 a").getAttribute("href"), "/objects/" + model.id);
    await card.getByRole("button", { name: "Show code" }).click();
    await dialog.waitFor();
    assert.equal(new URL(page.url()).searchParams.has("object"), false);
    assert.equal(await page.locator("#grid .card button[aria-haspopup=dialog]").count(), objects.length);
    assert.equal(await dialog.getByRole("tab").count(), 4);
    assert.equal(await dialog.getByRole("tab", { name: "HTML <model-viewer>" }).getAttribute("aria-selected"), "true");
    for (const [tab, expects] of [
      ["HTML <model-viewer>", ["<model-viewer", "autoplay></model-viewer>"]],
      ["Three.js GLTFLoader", ["GLTFLoader", "new THREE.AnimationMixer(model)", "clipAction(animations[0]).play()", "mixer.update(clock.getDelta())"]],
      ["React Three Fiber", ["useGLTF", "useAnimations(animations, scene)", "actions[names[0]]", "action.reset().play()"]],
      ["Direct GLB URL", [modelUrl]],
    ]) {
      await dialog.getByRole("tab", { name: tab, exact: true }).click();
      const snippet = await code.textContent();
      for (const expected of expects) assert.ok(snippet.includes(expected), `${tab} is missing ${expected}`);
      assert.ok(snippet.includes(tab.startsWith("HTML") ? modelUrl.replaceAll("&", "&amp;") : modelUrl));
      assert.equal(await dialog.getByRole("status").textContent(), "");
      await copy.click();
      await copied.waitFor();
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), snippet);
    }
    assert.equal(await code.textContent(), modelUrl);
    await dialog.getByRole("tab", { name: "Direct GLB URL" }).press("Home");
    assert.equal(await dialog.getByRole("tab", { name: "HTML <model-viewer>" }).getAttribute("aria-selected"), "true");
    await copy.click();
    await copied.waitFor();
    const screenshotDir = new URL("../artifacts/", import.meta.url);
    await mkdir(screenshotDir, { recursive: true });
    await page.screenshot({ path: new URL("show-code.png", screenshotDir).pathname });
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "Show code");

    for (const [locale, label, copyLabel] of [
      ["zh-Hant", "顯示程式碼", "複製"],
      ["zh-Hans", "显示代码", "复制"],
    ]) {
      await page.locator('#langswitch [data-lang="' + locale + '"]').click();
      await card.getByRole("button", { name: label, exact: true }).click();
      assert.equal(await card.locator("h3 a").getAttribute("href"), "/objects/" + model.id + "?lang=" + locale);
      const localized = page.getByRole("dialog", { name: label });
      await localized.getByRole("button", { name: copyLabel, exact: true }).waitFor();
      await page.keyboard.press("Escape");
    }

    await page.route(origin + "/api/objects", route => route.fulfill({
      json: { objects: [{ ...model, source_spec: JSON.stringify(sourceSpec) }] },
    }));
    await page.goto(origin + "/?lang=en&object=" + model.id, { waitUntil: "domcontentloaded" });
    await page.locator("#box").getByRole("button", { name: "Show code", exact: true }).click();
    await dialog.getByRole("tab", { name: "Parametric JSON" }).click();
    assert.deepEqual(JSON.parse(await code.textContent()), sourceSpec);
    await page.evaluate(() => {
      Object.defineProperty(navigator.clipboard, "writeText", { value: () => Promise.reject(new Error("Clipboard API unavailable")) });
    });
    await copy.click();
    await copied.waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await code.textContent());
    await dialog.getByRole("button", { name: "Close", exact: true }).click();
    await dialog.waitFor({ state: "hidden" });
    assert.equal(new URL(page.url()).pathname, "/objects/" + model.id);
    assert.equal(new URL(page.url()).hash, "#preview");
  } finally {
    await browser.close();
  }
});

test("live admin CRUD, REST and MCP uploads, review, R2 files and comments", { skip: !admin && "Set HK3D_ADMIN_TOKEN to run write checks" }, async t => {
  const ids = { objects: new Set(), submissions: new Set(), comments: new Set() };
  const authed = (method, json) => ({ method, json, token: admin });
  t.after(async () => {
    for (const kind of ["comments", "objects", "submissions"]) {
      for (const id of ids[kind]) {
        const path = kind === "comments" ? "/objects/" + id : `/${kind}/${id}`;
        await request(api + path, 200, authed("DELETE"));
      }
    }
  });
  const name = "HK3D E2E " + randomUUID();
  const model = fixtureGlb();
  const file = (body, type) => new Blob([body], { type });
  const fields = { name, title_zh: "測試模型", category: "street", themes: "e2e", author: "E2E fixture", licence: "CC0" };
  const created = await data(api + "/objects", 201, post({ ...fields, model_url: "https://example.org/fixture.glb" }, admin));
  ids.objects.add(created.id);
  const path = api + "/objects/" + created.id;
  assert.equal((await data(path, 200)).name, name);
  assert.equal((await data(path, 200, authed("PUT", { tags: "taxi" }))).object.tags, "taxi");
  assert.equal((await data(path, 200, authed("PATCH", { description: "Temporary test fixture" }))).object.description, "Temporary test fixture");
  await request(path, 400, authed("PATCH", {}));
  const fixtures = await data(api + "/objects?category=street&theme=e2e&q=" + encodeURIComponent(name), 200);
  assert.deepEqual(fixtures.objects.map(o => o.id), [created.id]);
  const next = await request(api + "/objects?limit=1", 200);
  if ((await next.json()).pagination.has_more) assert.match(next.headers.get("link"), /offset=1/);
  const offset = await data(api + "/objects?limit=1&offset=1&q=" + encodeURIComponent(name), 200);
  assert.deepEqual(offset.objects, []);
  const filtered = await request(api + "/objects?limit=1&offset=1&category=street&theme=e2e&q=" + encodeURIComponent(name), 200);
  const previous = new URL(filtered.headers.get("link").match(/^<([^>]+)>; rel="prev"$/)[1]);
  assert.deepEqual(Object.fromEntries(previous.searchParams), { limit: "1", offset: "0", category: "street", theme: "e2e", q: name });
  assert.ok((await data(api + "/search?q=taxi", 200)).objects.some(o => o.id === created.id));
  assert.ok((await data(api + "/themes", 200)).themes.some(x => x.theme === "e2e"));
  assert.equal((await tool("get_object", { id: created.id })).id, created.id);
  assert.equal((await tool("search_objects", { q: name })).objects[0].id, created.id);

  const comment = (await data(path + "/comments", 201, post({ body: name }, admin))).comment;
  const commentPath = `${created.id}/comments/${comment.id}`;
  ids.comments.add(commentPath);
  await request(path + "/comments", 409, post({ body: name }, admin));
  assert.equal((await tool("list_comments", { object_id: created.id })).comments[0].id, comment.id);
  assert.equal((await data(path + "/comments", 200)).comments[0].body, name);
  const newer = (await data(path + "/comments", 201, post({ body: name + " later" }, admin))).comment;
  const newerPath = `${created.id}/comments/${newer.id}`;
  ids.comments.add(newerPath);
  const firstCommentPage = await data(path + "/comments?order=newest&limit=1", 200);
  assert.equal(firstCommentPage.comments[0].id, newer.id);
  assert.equal((await data(path + "/comments?order=newest&limit=1&offset=" + firstCommentPage.pagination.next_offset, 200)).comments[0].id, comment.id);
  await request(api + "/objects/" + newerPath, 200, authed("DELETE"));
  ids.comments.delete(newerPath);
  await request(api + "/objects/" + commentPath, 200, authed("DELETE"));
  ids.comments.delete(commentPath);
  assert.deepEqual((await data(path + "/comments", 200)).comments, []);

  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  form.set("model", file(model, "model/gltf-binary"), "fixture.glb");
  form.set("preview", file(png, "image/png"), "fixture.png");
  form.set("source_spec", "[]");
  assert.match((await data(api + "/submissions", 400, { method: "POST", body: form })).error, /source_spec/);
  form.set("source_spec", JSON.stringify(sourceSpec));
  const pending = await data(api + "/submissions", 201, { method: "POST", body: form });
  ids.submissions.add(pending.id);
  const queue = api + "/submissions/" + pending.id;
  const unpublishedPath = "/media/models/submission-" + pending.id + ".glb";
  await request(unpublishedPath, 404);
  assert.ok((await data(api + "/submissions", 200, { token: admin })).submissions.some(x => x.id === pending.id));
  for (const [kind, payload] of [["model", model], ["preview", png]]) {
    const r = await request(queue + "/file/" + kind, 200, { token: admin });
    assert.deepEqual(Buffer.from(await r.arrayBuffer()), payload);
  }
  assert.equal((await data(queue + "/preview/flag", 200, post({ reason: "Test review" }, admin))).preview_status, "flagged");
  assert.equal((await data(queue + "/preview/reject", 200, post({}, admin))).preview_status, "rejected");
  assert.equal((await data(queue + "/preview/approve", 200, post({}, admin))).preview_status, "approved");
  assert.ok((await data(queue + "/classify", 200, post({}, admin))).ai);
  const approvals = await Promise.all([1, 2].map(() => fetch(origin + queue + "/approve", {
    method: "POST", headers: { Authorization: "Bearer " + admin }, signal: AbortSignal.timeout(40_000),
  })));
  const approvedObjects = await Promise.all(approvals.filter(r => r.ok).map(r => r.json()));
  for (const obj of approvedObjects) ids.objects.add(obj.object_id);
  assert.deepEqual(approvals.map(r => r.status).sort(), [200, 409]);
  const [approved] = approvedObjects;
  const approvedQueue = await data(api + "/submissions?status=approved", 200, { token: admin });
  assert.equal(approvedQueue.submissions.find(x => x.id === pending.id).object_id, approved.object_id);
  const modelPath = new URL(approved.model_url).pathname;
  assert.equal(approved.model_url, canonical + modelPath);
  assert.match(modelPath, new RegExp("^/media/models/submission-" + pending.id + "-[a-f0-9-]+\\.glb$"));
  assert.deepEqual(JSON.parse((await data(api + "/objects/" + approved.object_id, 200)).source_spec), sourceSpec);
  await request(queue + "/approve", 409, post({}, admin));
  const head = await request(modelPath, 200, { method: "HEAD" });
  assert.equal(Number(head.headers.get("content-length")), model.length);
  assert.equal(head.headers.get("content-type"), "model/gltf-binary");
  assert.equal(await head.text(), "");
  assert.deepEqual(Buffer.from(await (await request(modelPath, 200)).arrayBuffer()), model);
  assert.deepEqual(Buffer.from(await (await request(new URL(approved.thumbnail_url).pathname, 200)).arrayBuffer()), png);
  const download = api + "/objects/" + approved.object_id + "/download";
  await request(download, 401);
  const glb = await request(download + "?format=glb", 200, { token: admin });
  assert.match(glb.headers.get("content-disposition"), /attachment; filename=".*\.glb"/);
  assert.deepEqual(Buffer.from(await glb.arrayBuffer()), model);
  await request(download + "?format=zip", 400, { token: admin });
  await request(download + "?format=usdz", 404, { token: admin });
  if (linkedId) {
    const route = api + "/objects/" + linkedId + "/download?format=glb";
    await request(route, 401);
    const linked = await request(route, 200, { token: admin });
    assert.match(linked.headers.get("content-disposition"), /attachment; filename=".*\.glb"/);
    assert.equal(Buffer.from(await linked.arrayBuffer()).subarray(0, 4).toString(), "glTF");
  }

  const replacement = new FormData();
  replacement.set("model", file(model, "model/gltf-binary"), "new.glb");
  assert.deepEqual(JSON.parse((await data(path, 200, authed("PATCH", { source_spec: sourceSpec }))).object.source_spec), sourceSpec);
  const unchanged = (await data(path, 200, authed("PUT", { model_url: created.model_url }))).object;
  assert.deepEqual(JSON.parse(unchanged.source_spec), sourceSpec);
  const changedUrl = "https://example.org/replacement.glb";
  assert.equal((await data(path, 200, authed("PATCH", { model_url: changedUrl }))).object.source_spec, null);
  const withReplacement = (await data(path, 200, authed("PATCH", { model_url: created.model_url, source_spec: sourceSpec }))).object;
  assert.deepEqual(JSON.parse(withReplacement.source_spec), sourceSpec);
  const updated = (await data(path + "/files", 200, { method: "POST", token: admin, body: replacement })).object;
  assert.equal(updated.source_spec, null);
  assert.deepEqual(Buffer.from(await (await request(new URL(updated.model_url).pathname, 200)).arrayBuffer()), model);
  const mcp = await tool("upload_submission", { ...fields, name: name + " MCP", glb_base64: model.toString("base64") });
  ids.submissions.add(mcp.submission_id);
  assert.equal(mcp.status, "pending");
  assert.equal((await data(api + "/submissions/" + mcp.submission_id + "/reject", 200, post({}, admin))).rejected, mcp.submission_id);
  assert.ok(Array.isArray((await data(api + "/admin/members", 200, { token: admin })).members));
  for (const action of ["approve", "reject"]) await request(api + `/admin/members/${missing}/${action}`, 404, post({}, admin));
  assert.ok(Array.isArray((await data(api + "/admin/attribution", 200, { token: admin })).rows));

  await t.test("browser gallery, language, search and submit form", { skip: !playwright && "Set HK3D_PLAYWRIGHT_MODULE to the Playwright module path" }, async () => {
    const { chromium } = await import(playwright);
    const chrome = await chromium.launch({
      executablePath: process.env.HK3D_CHROME || undefined,
      args: process.env.HK3D_CHROME_RESOLVER_RULES ? ["--host-resolver-rules=" + process.env.HK3D_CHROME_RESOLVER_RULES] : [],
    });
    try {
      const page = await chrome.newPage({ viewport: { width: 1440, height: 1050 }, locale: "en" });
      const failures = [];
      page.on("pageerror", error => failures.push(error.message));
      const screenshotDir = new URL("../artifacts/", import.meta.url);
      await mkdir(screenshotDir, { recursive: true });
      assert.equal((await page.goto(origin + "/?lang=en")).status(), 200);
      await page.locator("#grid .card").filter({ hasText: name }).first().waitFor();
      await page.screenshot({ path: new URL("gallery.png", screenshotDir).pathname });
      await page.locator('#langswitch [data-lang="zh-Hant"]').click();
      await page.locator('html[lang="zh-Hant"]').waitFor({ state: "attached" });
      await page.locator('#langswitch [data-lang="en"]').click();
      await page.locator("#q").fill("taxi");
      const searched = page.waitForResponse(r => r.url().includes("/api/search?q=taxi") && r.ok());
      await page.locator("#searchBtn").click();
      await searched;
      await page.locator("#grid .card").filter({ hasText: name }).first().waitFor();
      await page.screenshot({ path: new URL("search.png", screenshotDir).pathname });
      await page.locator("#submitOpen").click();
      await page.locator("#submitForm").waitFor();
      for (const label of ["Name (English) *", "Name (Chinese) *", "Author *"]) {
        const input = page.locator("#submitForm").getByRole("textbox", { name: label, exact: true });
        await input.fill(label);
        assert.equal(await input.inputValue(), label);
      }
      for (const [locale, title, note] of [
        ["en", "Log in to comment", "Create an account to join the Beta waitlist. You can post comments after admin approval."],
        ["zh-Hant", "登入先可以留言", "建立帳戶加入 Beta 等候名單，管理員批准後就可以發表留言。"],
        ["zh-Hans", "登录后才可留言", "创建账户加入 Beta 等候名单，管理员批准后即可发表留言。"],
      ]) {
        assert.equal((await page.goto(origin + "/?lang=" + locale + "&object=" + approved.object_id)).status(), 200);
        await page.locator("#commentsSection").getByRole("button", { name: title, exact: true }).click();
        const auth = page.locator("#authBox");
        await auth.getByRole("heading", { name: title, exact: true }).waitFor();
        await auth.getByText(note, { exact: true }).waitFor();
        assert.equal(await page.evaluate(() => sessionStorage.getItem("hk3d-pending-download")), null);
        await auth.screenshot({ path: new URL("comment-login-" + locale + ".png", screenshotDir).pathname });
      }
      assert.equal((await page.goto(origin + "/?lang=en&object=" + approved.object_id)).status(), 200);
      await page.getByRole("button", { name: "Download GLB", exact: true }).click();
      const auth = page.locator("#authBox");
      await auth.getByRole("heading", { name: "Log in to download", exact: true }).waitFor();
      await auth.getByText("Beta waitlist: create an account to join the waitlist. Downloads unlock after admin approval.", { exact: true }).waitFor();
      if (linkedId) {
        const linked = await data(api + "/objects/" + linkedId, 200);
        assert.equal((await page.goto(origin + "/?lang=en&object=" + linkedId)).status(), 200);
        await page.waitForFunction(() => document.querySelector("model-viewer")?.loaded, { timeout: 25_000 });
        assert.equal(await page.locator("model-viewer").getAttribute("src"), linked.model_url);
        await page.getByRole("button", { name: "Download GLB", exact: true }).waitFor();
        await page.screenshot({ path: new URL("imported-model.png", screenshotDir).pathname });
      }
      assert.deepEqual(failures, []);
    } finally {
      await chrome.close();
    }
  });
  await request(path, 200, authed("DELETE"));
  ids.objects.delete(created.id);
  await request(path, 404);
  await request(new URL(updated.model_url).pathname, 404);
});
