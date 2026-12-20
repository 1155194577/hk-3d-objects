import assert from "node:assert/strict";
import { test } from "node:test";
import { Script, runInNewContext } from "node:vm";
import worker from "../web/worker.js";

const site = "https://hk3d.johnny-co.tech";
const previewHost = "https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev";
const entries = [{
  id: 1, category: "food", name: 'Milk tea & "$&"', title_zh: "黑白奶茶杯（真掃描）",
  description: '繁體：掃描的奶茶杯。简体：扫描的奶茶杯。EN: A $& </script> scan of a milk tea cup.',
  thumbnail_url: previewHost + "/previews/test.jpg?v=test&size=wide",
  model_url: previewHost + "/models/test.glb", updated_at: "2026-12-01T12:00:00Z",
}, {
  id: 2, category: "culture", name: "Lion", title_zh: "獅子",
  thumbnail_url: site + "/media/previews/lion.jpg", description: "A lion sculpture model.",
}];
const env = { API: { fetch: () => Response.json({ objects: entries }) } };
const request = (path, environment = env) => worker.fetch(new Request("https://worker.example" + path), environment);
const graph = html => JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])["@graph"];

test("publishes and serves nested linked thumbnails", async t => {
  const path = "/previews/cuhk/campus.jpg";
  const object = { id: 3, category: "campus", name: "Campus hall", thumbnail_url: previewHost + path };
  const environment = { API: { fetch: () => Response.json({ objects: [object] }) } };
  const home = await (await request("/", environment)).text();
  const detail = await (await request("/objects/3", environment)).text();
  assert.ok(home.includes('<img src="' + path + '"'));
  assert.ok(detail.includes('<img src="' + path + '"'));
  assert.equal(graph(detail)[0].image, site + path);
  assert.ok(detail.includes('<meta property="og:image" content="' + site + path + '">'));
  assert.ok((await (await request("/sitemap.xml", environment)).text()).includes("<image:loc>" + site + path + "</image:loc>"));

  const upstream = t.mock.method(globalThis, "fetch", async url => {
    assert.equal(String(url), previewHost + path);
    return new Response("image", { headers: { "Content-Type": "image/jpeg" } });
  });
  const response = await request(path, environment);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "image/jpeg");
  assert.equal(await response.text(), "image");
  assert.equal((await request("/previews/cuhk/%2Fcampus.jpg", environment)).status, 404);
  assert.equal(upstream.mock.callCount(), 1);
});

test("renders object metadata, localized headings, breadcrumbs and thumbnails on the canonical host", async () => {
  const english = await (await request("/objects/1")).text();
  assert.ok(english.includes('<link rel="canonical" href="' + site + '/objects/1">'));
  assert.ok(english.includes("<h1>Milk tea &amp; &quot;$&amp;&quot;</h1>"));
  assert.ok(english.includes('<meta property="og:image" content="' + site + '/previews/test.jpg?v=test&amp;size=wide">'));
  assert.ok(english.includes('<meta name="twitter:image" content="' + site + '/previews/test.jpg?v=test&amp;size=wide">'));
  assert.ok(english.includes("<p>A $&amp; &lt;/script&gt; scan of a milk tea cup.</p>"));
  assert.doesNotMatch(english.split("</head>")[0], /<script[^>]+src="https:\/\/ajax\.googleapis\.com\/ajax\/libs\/model-viewer\//);
  const [model, crumb] = graph(english);
  assert.equal(model["@type"], "3DModel");
  assert.equal(model.description, "A $& </script> scan of a milk tea cup.");
  assert.equal(model.encoding.encodingFormat, "model/gltf-binary");
  assert.equal(crumb.itemListElement[1].item, site + "/category/food");
  new Script(english.match(/<script>\s*(const API=[\s\S]+?)<\/script>/)[1]);
  const hans = await (await request("/?object=1&lang=zh-Hans")).text();
  assert.ok(hans.includes('<html lang="zh-Hans">'));
  assert.ok(hans.includes('<link rel="canonical" href="' + site + '/objects/1?lang=zh-Hans">'));
  assert.ok(hans.includes('<link rel="alternate" hreflang="x-default" href="' + site + '/objects/1">'));
  assert.ok(hans.includes("<h1>黑白奶茶杯（真扫描）</h1>"));
  assert.equal(graph(hans)[0].description, "扫描的奶茶杯。");
});

test("server renders category links, their own filtered list, and a catalog dataset", async () => {
  const home = await (await request("/")).text();
  assert.match(home, /<a href="\/category\/food">Food<\/a>/);
  assert.match(home, /<a href="\/objects\/1">Milk tea/);
  const data = graph(home).find(x => x["@type"] === "Dataset");
  assert.equal(data.distribution.contentUrl, site + "/api/objects");
  const category = await (await request("/category/culture?lang=zh-Hant")).text();
  const [page, list] = graph(category);
  assert.equal(page.url, site + "/category/culture?lang=zh-Hant");
  assert.deepEqual(list.itemListElement.map(item => item.url), [site + "/objects/2?lang=zh-Hant"]);
  assert.ok(category.includes('<img src="/media/previews/lion.jpg"'));
  assert.ok(category.includes("<h1>文化 — 香港 3D 模型</h1>"));
  assert.ok(!category.includes('data-object-id="1"'));
});

test("uses unlabeled bilingual passages and retains Han names in English prose", async () => {
  const chinese = "通用地鐵站職員：藍綠制服、帽、職員證（獨立節點）。";
  const english = "Generic metro station staff at 星光站 in teal uniform, with a separate ID badge.";
  const objects = [chinese + english, english + " " + chinese, english].map((description, i) =>
    ({ id: i + 1, name: "Station staff", description }));
  const environment = { API: { fetch: () => Response.json({ objects }) } };
  for (const { id } of objects) {
    const html = await (await request("/objects/" + id, environment)).text();
    assert.ok(html.includes('<meta name="description" id="metaDesc" content="' + english + '">'));
    assert.equal(graph(html)[0].description, english);
  }
  const hant = await (await request("/objects/1?lang=zh-Hant", environment)).text();
  const hans = await (await request("/objects/1?lang=zh-Hans", environment)).text();
  assert.equal(graph(hant)[0].description, chinese);
  assert.match(graph(hans)[0].description, /^通用地铁站职员/);
});

test("retains the only available description and required attribution in every language", async () => {
  const copy = "Approx 3x4m footprint, 3m tall. Source: Lands Department, HKSAR Government (attribution required). Nearest building: 神學樓 Theology Building.";
  const objects = [
    { id: 210, name: "CUHK campus building", title_zh: "中大校園建築", description: copy },
    { id: 211, name: "Building", description: "EN: " + copy },
  ];
  const environment = { API: { fetch: () => Response.json({ objects }) } };
  for (const { id } of objects) {
    for (const suffix of ["", "?lang=zh-Hant", "?lang=zh-Hans"]) {
      const html = await (await request("/objects/" + id + suffix, environment)).text();
      assert.equal(graph(html)[0].description, copy);
      assert.ok(html.includes('<meta name="description" id="metaDesc" content="' + copy + '">'));
      assert.ok(html.includes("<p>" + copy + "</p>"));
    }
  }
});

test("Authgear saves the localized preview fragment across sign-in and admin retries", async () => {
  const environment = { ...env, AUTHGEAR_ISSUER: "https://login.example", AUTHGEAR_CLIENT_ID: "fixture" };
  const html = await (await request("/objects/1?lang=zh-Hant", environment)).text();
  const login = html.match(/^async function authgearLogin\([^)]*\)\{[\s\S]*?^\}/m)[0];
  const preview = "/objects/1?lang=zh-Hant#preview";
  const session = new Map();
  for (const path of [preview, "/admin"]) {
    const durable = new Map();
    const location = new URL(path, site);
    await runInNewContext(login + '\nauthgearLogin("login")', {
      location, crypto, TextEncoder, URLSearchParams,
      AUTHGEAR_ISSUER: environment.AUTHGEAR_ISSUER,
      AUTHGEAR_CLIENT_ID: environment.AUTHGEAR_CLIENT_ID,
      AUTHGEAR_REDIRECT: site + "/admin",
      b64uBytes: bytes => Buffer.from(bytes).toString("base64url"),
      sessionStorage: { getItem: key => session.get(key), setItem: (key, value) => session.set(key, value) },
      localStorage: { setItem: (key, value) => durable.set(key, value) },
    });
    assert.equal(session.get("hk3d-auth-return"), preview);
    assert.equal(JSON.parse(durable.get("hk3d-pkce")).ret, preview);
    assert.equal(location.origin, environment.AUTHGEAR_ISSUER);
  }
});

test("sitemap uses self-canonical alternates for all objects and categories", async () => {
  const result = await request("/sitemap.xml");
  assert.match(result.headers.get("cache-control"), /s-maxage/);
  const sitemap = await result.text();
  for (const path of ["/", "/objects/1", "/objects/2", "/category/food", "/category/culture"]) {
    for (const lang of ["en", "zh-Hant", "zh-Hans"]) {
      const url = site + path + (lang === "en" ? "" : "?lang=" + lang);
      assert.ok(sitemap.includes("<loc>" + url + "</loc>"));
      assert.ok(sitemap.includes('hreflang="' + lang + '" href="' + url + '"'));
    }
  }
  assert.ok(sitemap.includes("<image:loc>" + site + "/previews/test.jpg?v=test&amp;size=wide</image:loc>"));
  assert.ok(!sitemap.includes("?object="));
  assert.match(await (await request("/robots.txt")).text(), /^Sitemap: https:\/\/hk3d\.johnny-co\.tech\/sitemap\.xml$/m);
});

test("missing pages are 404, and catalog outages are not treated as missing or empty pages", async () => {
  for (const path of ["/objects/999", "/category/invalid", "/category/%FF", "/?object=999"]) {
    assert.equal((await request(path)).status, 404, path);
  }
  const broken = { API: { fetch: () => new Response("unavailable", { status: 503 }) } };
  for (const path of ["/sitemap.xml", "/objects/1", "/category/food"]) {
    const response = await request(path, broken);
    assert.equal(response.status, 503, path);
    assert.equal(response.headers.get("cache-control"), "no-store");
  }
  const admin = await request("/admin");
  const submit = await request("/submit");
  for (const response of [admin, submit]) {
    assert.match(response.headers.get("x-robots-tag"), /noindex/);
    assert.doesNotMatch(await response.text(), /rel="canonical"/);
  }
});
