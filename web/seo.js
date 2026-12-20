import { Converter } from "opencc-js/t2cn";

export const LANGS = ["en", "zh-Hant", "zh-Hans"];
export const SITE = "https://hk3d.johnny-co.tech";
export const PREVIEW_ORIGIN = "https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev";
export const OG_IMAGE = "/previews/cup-preview.jpg";
export const escHtml = s => String(s ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[c]));
export const scriptValue = value => JSON.stringify(value).replaceAll("<", "\\u003c");
export const locale = value => LANGS.includes(value) ? value : "en";
export function localizedPath(path, lang) {
  return path + (lang === "en" ? "" : "?lang=" + lang);
}

const EN = {
  name: "Hong Kong 3D Asset Database", heading: "Hong Kong 3D assets",
  description: "Search and download 3D assets of everyday Hong Kong objects: cha chaan teng, convenience stores, transport, street and culture. Real GLB models included.",
  categories: { transport: "Transport", food: "Food", street: "Street", culture: "Culture", buildings: "Buildings", campus: "Campus", furniture: "Furniture", convenience: "Convenience stores", "convenience-store": "Convenience stores" },
  browse: "Browse by category", breadcrumb: "Breadcrumb", viewer: "Open 3D preview", author: "Author", licence: "Licence", real3d: "Real 3D",
  categoryTitle: name => name + " — Hong Kong 3D models",
  categoryDesc: (name, count) => "Browse " + count + " Hong Kong 3D assets in " + name + ", with model previews and licensing details.",
  objectDesc: name => "Explore the " + name + " 3D asset, with model preview and licensing details.",
};
const HANT = {
  name: "香港 3D 資產資料庫", heading: "香港 3D 資產",
  description: "搜尋及下載香港常見物件 3D 資產：茶餐廳、便利店、交通、街道與文化，附真 GLB 模型。",
  categories: { transport: "交通", food: "食物", street: "街道", culture: "文化", buildings: "建築", campus: "校園", furniture: "傢俬", convenience: "便利店", "convenience-store": "便利店" },
  browse: "按分類瀏覽", breadcrumb: "瀏覽路徑", viewer: "開啟 3D 預覽", author: "作者", licence: "授權", real3d: "真 3D",
  categoryTitle: name => name + " — 香港 3D 模型",
  categoryDesc: (name, count) => "瀏覽「" + name + "」分類的 " + count + " 件香港 3D 資產，查看模型預覽及授權資料。",
  objectDesc: name => "探索「" + name + "」的 3D 資產，查看模型預覽及授權資料。",
};
let converter;
const toHans = text => (converter ??= Converter({ from: "hk", to: "cn" }))(text);
const HANS = {
  ...HANT, name: "香港 3D 资产资料库", heading: "香港 3D 资产",
  description: "搜索及下载香港常见物件 3D 资产：茶餐厅、便利店、交通、街道与文化，附真 GLB 模型。",
  categories: { ...HANT.categories, buildings: "建筑", campus: "校园", furniture: "家具" },
  browse: "按类别浏览", breadcrumb: "浏览路径", viewer: "打开 3D 预览", licence: "授权",
  categoryDesc: (name, count) => "浏览“" + name + "”类别的 " + count + " 件香港 3D 资产，查看模型预览及授权资料。",
  objectDesc: name => "探索“" + name + "”的 3D 资产，查看模型预览及授权资料。",
};
const TEXT = { en: EN, "zh-Hant": HANT, "zh-Hans": HANS };

export const objectPath = id => "/objects/" + encodeURIComponent(id);
export const categoryPath = category => "/category/" + encodeURIComponent(category);
const categoryName = (category, lang) =>
  Object.hasOwn(TEXT[lang].categories, category) ? TEXT[lang].categories[category] : category;
function objectName(object, lang) {
  if (lang === "en") return object.name;
  const name = object.title_zh || object.name;
  return lang === "zh-Hans" ? toHans(name) : name;
}

function description(object, lang, name) {
  const raw = (object.description || "").trim();
  const parts = [...raw.matchAll(/(繁體|繁体|簡體|简体|EN)\s*[:：]\s*/g)];
  const section = (label) => {
    const i = parts.findIndex(part => label.test(part[1]));
    return i < 0 ? "" : raw.slice(parts[i].index + parts[i][0].length, parts[i + 1]?.index).trim();
  };
  if (parts.length) {
    const english = section(/^EN$/);
    const traditional = section(/繁體|繁体/);
    const simplified = section(/簡體|简体/);
    const localized = lang === "en" ? english : lang === "zh-Hant" ? traditional : simplified || toHans(traditional);
    return localized || english || traditional || simplified || TEXT[lang].objectDesc(name);
  }

  const paragraphs = raw.split(/(?<=[。！？])\s*|(?<=[.!?])\s+(?=\p{Script=Han})|\r?\n/u);
  const copy = paragraphs.filter(paragraph => {
    const han = paragraph.match(/\p{Script=Han}/gu)?.length || 0;
    const latinWords = paragraph.match(/\p{Script=Latin}+/gu) || [];
    const english = !han || (latinWords.length >= 3 && latinWords.join("").length > han);
    return lang === "en" ? english : !english;
  }).map(paragraph => paragraph.trim()).filter(Boolean).join(" ");
  return (lang === "zh-Hans" ? toHans(copy) : copy) || raw || TEXT[lang].objectDesc(name);
}

export const PREVIEW_PATH = /^\/previews\/(?:[a-z0-9_-][a-z0-9._-]*\/)*[a-z0-9._-]+\.(?:jpg|jpeg|png|webp|avif|gif)$/i;
function thumbnailPath(object, site, previewOrigin) {
  try {
    const url = new URL(object.thumbnail_url, site);
    if (url.origin === site && /^\/media\/previews\/[a-z0-9.-]+$/i.test(url.pathname)) return url.pathname + url.search;
    if (url.origin === previewOrigin && PREVIEW_PATH.test(url.pathname)) return url.pathname + url.search;
  } catch {}
  return "";
}

function alternateLinks(site, path, pathFor, tag) {
  return [...LANGS, "x-default"].map(lang => tag(lang, site + pathFor(path, lang === "x-default" ? "en" : lang))).join("\n");
}

export function htmlAlternates(site, path, pathFor = localizedPath) {
  return alternateLinks(site, path, pathFor, (lang, url) => '<link rel="alternate" hreflang="' + lang + '" href="' + escHtml(url) + '">');
}

const modified = object => /^(\d{4}-\d{2}-\d{2})(?:T| |$)/.exec(object?.updated_at || object?.created_at || "")?.[1];
const latest = objects => objects.map(modified).filter(Boolean).sort().pop();
const LEGAL_PATHS = ["/terms", "/privacy"];
const legalPath = (path, lang) => path + "?lang=" + lang;
const STATIC_PAGES = {
  "/api-docs": "", "/connect": "", "/temple": "/previews/hk-temple-preview.jpg?v=batch2",
  "/metro-sim": "/previews/hk-mtr-platform-sign-preview.jpg?v=metro1",
};
export const catalogCategories = objects => [...new Set(objects.map(object => object.category).filter(Boolean))].sort();
const isGlb = object => /\.glb(?:[?#]|$)/i.test(object.model_url);

export function sitemap(site, previewOrigin, objects) {
  const entry = (path, date, alternates, img) =>
    "<url><loc>" + escHtml(site + path) + "</loc>" + (date ? "<lastmod>" + date + "</lastmod>" : "")
    + alternates + (img ? "<image:image><image:loc>" + escHtml(site + img) + "</image:loc></image:image>" : "") + "</url>";
  const localizedEntries = (path, date, img, pathFor = localizedPath) => {
    const alternates = alternateLinks(site, path, pathFor, (lang, url) =>
      '<xhtml:link rel="alternate" hreflang="' + lang + '" href="' + escHtml(url) + '"/>');
    return LANGS.map(lang => entry(pathFor(path, lang), date, alternates, img));
  };
  const entries = [
    ...localizedEntries("/", latest(objects), OG_IMAGE),
    ...catalogCategories(objects).flatMap(category => localizedEntries(categoryPath(category), latest(objects.filter(x => x.category === category)), "")),
    ...objects.flatMap(object => localizedEntries(objectPath(object.id), modified(object), thumbnailPath(object, site, previewOrigin))),
    ...Object.entries(STATIC_PAGES).map(([path, image]) => entry(path, "", "", image)),
    ...LEGAL_PATHS.flatMap(path => localizedEntries(path, "", "", legalPath)),
  ];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
    + entries.join("\n") + "\n</urlset>\n";
}

export function galleryPage({ site, previewOrigin, lang, objects, object, category, indexable }) {
  const d = TEXT[lang];
  const path = object ? objectPath(object.id) : category ? categoryPath(category) : "/";
  const canonical = site + localizedPath(path, lang);
  const name = object ? objectName(object, lang) : category ? categoryName(category, lang) : d.heading;
  const heading = category ? d.categoryTitle(name) : name;
  const title = category ? heading : object ? name + " — " + d.name : d.name;
  const list = category ? objects.filter(x => x.category === category) : objects;
  const fullDesc = object ? description(object, lang, name) : category ? d.categoryDesc(name, list.length) : d.description;
  const desc = Array.from(fullDesc).slice(0, 300).join("");
  const thumbnail = object ? thumbnailPath(object, site, previewOrigin) : "";
  const img = site + (thumbnail || OG_IMAGE);
  const imageAlt = thumbnail ? name : d.name;
  const breadcrumbs = [{ name: d.heading, item: site + localizedPath("/", lang) }];
  if (object?.category || category) {
    const cat = object?.category || category;
    breadcrumbs.push({ name: categoryName(cat, lang), item: site + localizedPath(categoryPath(cat), lang) });
  }
  if (object) breadcrumbs.push({ name, item: canonical });

  const graph = object ? [{
    "@type": "3DModel", "@id": canonical + "#model", name, description: fullDesc, url: canonical,
    image: img, inLanguage: lang, dateModified: modified(object), keywords: [object.category, object.themes, object.tags].filter(Boolean).join(", "),
    creator: object.author ? { "@type": "Person", name: object.author } : undefined,
    license: /^https?:\/\/\S+$/i.test(object.licence) ? object.licence : undefined,
    encoding: isGlb(object) ? { "@type": "MediaObject", encodingFormat: "model/gltf-binary" } : undefined,
    isPartOf: { "@id": site + localizedPath("/", lang) + "#dataset" },
  }] : [{
    "@type": "CollectionPage", name: heading, description: fullDesc, url: canonical, inLanguage: lang,
    mainEntity: { "@id": canonical + "#list" },
  }, {
    "@type": "ItemList", "@id": canonical + "#list", name: heading, numberOfItems: list.length,
    itemListElement: list.map((x, i) => ({
      "@type": "ListItem", position: i + 1, name: objectName(x, lang), url: site + localizedPath(objectPath(x.id), lang),
    })),
  }];
  if (!object && !category) graph.push({
    "@type": "Dataset", "@id": canonical + "#dataset", name: d.name, description: d.description, url: canonical,
    inLanguage: LANGS, dateModified: latest(objects), isAccessibleForFree: true,
    creator: { "@type": "Organization", name: d.name, url: site },
    distribution: { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: site + "/api/objects" },
  });
  if (breadcrumbs.length > 1) graph.push({
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  });

  const tags = (attribute, entries) => Object.entries(entries).map(([key, value]) =>
    '<meta ' + attribute + '="' + key + '" content="' + escHtml(value) + '">').join("\n");
  const meta = indexable ? [
    '<link rel="canonical" href="' + escHtml(canonical) + '">',
    htmlAlternates(site, path),
    tags("property", { "og:type": "website", "og:site_name": d.name, "og:title": title, "og:description": desc,
      "og:url": canonical, "og:image": img, "og:image:alt": imageAlt, "og:locale": { en: "en_US", "zh-Hant": "zh_HK", "zh-Hans": "zh_CN" }[lang] }),
    tags("name", { "twitter:card": "summary_large_image", "twitter:title": title, "twitter:description": desc,
      "twitter:url": canonical, "twitter:image": img, "twitter:image:alt": imageAlt }),
    '<script type="application/ld+json">' + scriptValue({ "@context": "https://schema.org", "@graph": graph }) + '</script>',
  ].join("\n") : "";

  const link = (path, label) => '<a href="' + escHtml(localizedPath(path, lang)) + '">' + escHtml(label) + '</a>';
  const cats = indexable && !object ? '<nav class="category-nav" aria-label="' + escHtml(d.browse) + '">'
    + catalogCategories(objects).map(cat => link(categoryPath(cat), categoryName(cat, lang))).join("") + '</nav>' : "";
  const trail = breadcrumbs.length > 1 ? '<nav class="breadcrumbs" aria-label="' + escHtml(d.breadcrumb) + '"><ol>'
    + breadcrumbs.map((crumb, i) => '<li>' + (i === breadcrumbs.length - 1 ? escHtml(crumb.name)
      : link(new URL(crumb.item).pathname, crumb.name)) + '</li>').join("") + '</ol></nav>' : "";
  const detail = object ? '<article class="asset-detail">' + (thumbnail ? '<img src="' + escHtml(thumbnail)
    + '" alt="' + escHtml(name) + '" width="720" height="480" fetchpriority="high">' : "")
    + '<p>' + escHtml(fullDesc) + '</p><dl>'
    + (object.author ? '<dt>' + escHtml(d.author) + '</dt><dd>' + escHtml(object.author) + '</dd>' : "")
    + (object.licence ? '<dt>' + escHtml(d.licence) + '</dt><dd>' + escHtml(object.licence) + '</dd>' : "")
    + '</dl><button type="button" class="searchbtn" data-open-preview="' + escHtml(object.id) + '">' + escHtml(d.viewer)
    + '</button></article>' : "";
  const grid = indexable ? (object ? objects.filter(x => x.category === object.category && x.id !== object.id).slice(0, 8) : list)
    .map((x, i) => {
      const label = objectName(x, lang);
      const image = thumbnailPath(x, site, previewOrigin);
      return '<article class="card" data-object-id="' + escHtml(x.id) + '"><div class="thumb">'
        + (image ? '<img src="' + escHtml(image) + '" alt="' + escHtml(label) + '" width="320" height="160"'
          + (i < 4 && !object ? "" : ' loading="lazy"') + ' decoding="async">' : "🧊") + '</div><h3>'
        + link(objectPath(x.id), label) + '</h3>' + (isGlb(x) ? '<span class="tag real">' + escHtml(d.real3d) + '</span>' : "")
        + '<span class="tag">' + escHtml(categoryName(x.category, lang)) + '</span></article>';
    }).join("") : "";

  return { path, title, desc, name, heading, description: object ? "" : fullDesc, meta, trail, cats, detail, grid, galleryHeading: d.heading };
}
