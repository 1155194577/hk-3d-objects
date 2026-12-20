const LEGACY_NAMES = ["","Red Taxi","Double-Decker Bus","Tram (Ding Ding)","MTR Train","Star Ferry","Junk Boat","Bamboo Scaffolding","Neon Sign","Cha Chaan Teng Booth","Egg Tart","Pineapple Bun","Milk Tea","Dim Sum Steamer","Mahjong Tile","Red-White-Blue Bag","Public Housing Block","Tong Lau","Temple","Lion Dance Head","Mid-Autumn Lantern","Slurpee Cup","Onigiri","Sandwich","Cup Noodles","Bottled Tea","Canned Coffee","Sausage Bun","Fish Balls Cup","Siu Mai","Magazine Rack","ATM","Octopus Card Reader","Black & White Milk Tea Cup (real scan)","HK Fire Services Rescue Truck F2541"];
const HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hong Kong 3D Asset Database</title>
<script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"></script>
<meta name="description" id="metaDesc" content="A 3D asset database of common Hong Kong objects: cha chaan teng, convenience stores, transport, street and culture.">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="preconnect" href="https://ajax.googleapis.com" crossorigin>
<link rel="preconnect" href="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev" crossorigin>
<link rel="preconnect" href="https://hk-3d-objects-api.taigu3103.workers.dev" crossorigin>
<meta name="theme-color" content="#2563eb">
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpolygon points='32,4 58,19 32,34 6,19' fill='%2338bdf8'/%3E%3Cpolygon points='6,19 32,34 32,60 6,45' fill='%232563eb'/%3E%3Cpolygon points='58,19 32,34 32,60 58,45' fill='%23dc2626'/%3E%3C/svg%3E">
<link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpolygon points='32,4 58,19 32,34 6,19' fill='%2338bdf8'/%3E%3Cpolygon points='6,19 32,34 32,60 6,45' fill='%232563eb'/%3E%3Cpolygon points='58,19 32,34 32,60 58,45' fill='%23dc2626'/%3E%3C/svg%3E">

<!--SEO_META-->
<style>
*{box-sizing:border-box}html{scroll-padding-top:88px}body{margin:0;font-family:system-ui,-apple-system,"PingFang HK","PingFang SC","Microsoft JhengHei","Microsoft YaHei",sans-serif;background:#fbfcfe;color:#0b1220}
.site-header{position:sticky;top:0;z-index:50;background:rgba(251,252,254,.82);backdrop-filter:blur(14px) saturate(1.5);-webkit-backdrop-filter:blur(14px) saturate(1.5);border-bottom:1px solid rgba(226,232,240,.9)}
nav{max-width:1200px;margin:auto;padding:12px 24px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:nowrap}
.search-shortcut{border:1px solid #e2e8f0;background:rgba(255,255,255,.9);color:#334155;border-radius:99px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap}
.search-shortcut:hover{border-color:#2563eb;color:#2563eb}
.logo{font-weight:800;font-size:18px;display:flex;align-items:center;gap:9px;white-space:nowrap}.logo span{color:#2563eb}.logo-mark{width:32px;height:32px;flex:none;display:block}.sharebtn{border:1px solid #e2e8f0;background:rgba(255,255,255,.9);color:#334155;border-radius:99px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}.sharebtn:hover{border-color:#2563eb;color:#2563eb}.sharebtn svg{width:15px;height:15px}.sharebar{margin:16px 0 4px}.sharebar h3{margin:0 0 10px;font-size:15px}.sharerow{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.shareicon{width:44px;height:44px;border-radius:50%;border:0;display:inline-flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;text-decoration:none;flex:none;transition:.15s}.shareicon:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(15,23,42,.18)}.shareicon svg{width:22px;height:22px;fill:currentColor}.shareicon.fb{background:#1877f2}.shareicon.x{background:#000}.shareicon.wa{background:#25d366}.shareicon.tg{background:#229ed9}.shareicon.ig{background:linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)}.shareicon.copy{background:#475569}.shareicon.native{background:#2563eb}.sharemsg{font-size:13px;color:#16a34a;min-height:18px;margin:8px 0 0}.comments{margin:20px 0 4px;border-top:1px solid #e2e8f0;padding-top:16px}.comments h3{margin:0 0 12px;font-size:16px}.comment{border:1px solid #e2e8f0;border-radius:12px;padding:10px 14px;margin:8px 0;background:#fbfcfe}.comment .cmeta{font-size:12px;color:#94a3b8;margin-bottom:4px}.comment .cbody{white-space:pre-wrap;word-break:break-word;color:#1e293b}.comment textarea{width:100%;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;font-size:15px;font-family:inherit}.cempty{color:#94a3b8;font-size:14px}.cdel{background:none;border:0;color:#dc2626;cursor:pointer;font-size:12px;padding:0;margin-left:8px}
.navright{display:flex;align-items:center;gap:16px}.loginbtn{background:#0f172a;color:#fff;border:0;border-radius:99px;padding:8px 16px;cursor:pointer;font-weight:700;font-size:14px}.useremail{font-size:13px;color:#334155;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.adminlink{font-size:14px;font-weight:700;color:#2563eb;text-decoration:none}
.navlink{color:#475569;font-size:14px}
.langswitch{display:flex;border:1px solid #e2e8f0;border-radius:99px;overflow:hidden;background:#fff}
.langswitch button{border:0;background:none;padding:7px 13px;font-size:13px;color:#475569;cursor:pointer}
.langswitch button.active{background:#2563eb;color:#fff;font-weight:700}
.hero{max-width:900px;margin:auto;padding:48px 24px 10px;text-align:center}
.badge{display:inline-block;border:1px solid #dbeafe;background:#eff6ff;color:#2563eb;border-radius:99px;padding:6px 14px;font-size:13px;font-weight:600}
h1{margin:26px 0 0;font-size:clamp(44px,8vw,76px);line-height:1.04;letter-spacing:-.03em;font-weight:850}
h1 .blue{color:#2563eb;display:block}
.sub{color:#64748b;font-size:18px;line-height:1.6;margin:22px auto 0;max-width:620px}
.searchbar{margin:34px auto 0;max-width:820px;background:#fff;border:1px solid #e2e8f0;border-radius:99px;box-shadow:0 12px 34px rgba(15,23,42,.08);display:flex;align-items:center;padding:6px;gap:4px}
.searchbar input{flex:1;min-width:0;border:0;outline:0;padding:13px 16px;font-size:16px;background:transparent;color:#0b1220}
.searchbar select{border:0;border-left:1px solid #e2e8f0;outline:0;padding:12px 10px;font-size:15px;background:transparent;color:#334155;max-width:190px}
.searchbtn{background:#2563eb;color:#fff;border:0;border-radius:99px;padding:13px 30px;font-size:16px;font-weight:700;cursor:pointer;white-space:nowrap}
.searchbtn:hover{background:#1d4ed8}
.trending{margin-top:20px;color:#94a3b8;font-size:14px;display:flex;gap:18px;justify-content:center;flex-wrap:wrap}
.trending button{background:none;border:0;color:#475569;font-size:14px;cursor:pointer;padding:0}
.trending button:hover{color:#2563eb}
.nlchips{margin:16px auto 0;max-width:820px;display:none;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;font-size:13px;color:#64748b}.nlchips.show{display:flex}.nlchip{background:#eff6ff;border:1px solid #bfdbfe;color:#1d4ed8;border-radius:99px;padding:4px 12px;font-weight:600}.nlchip.kw{background:#f8fafc;border-color:#e2e8f0;color:#475569;font-weight:500}.nlclear{background:none;border:0;color:#2563eb;cursor:pointer;font-size:13px;text-decoration:underline;padding:0}.searchbtn:disabled{opacity:.6;cursor:wait}
.stats{max-width:900px;margin:54px auto 0;padding:0 24px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;text-align:center}
.stat b{font-size:30px;display:block;letter-spacing:-.02em}
.stat span{color:#94a3b8;font-size:13px}
.count{max-width:1100px;margin:56px auto 0;padding:0 24px;color:#64748b;font-size:14px}
.grid{max-width:1100px;margin:auto;padding:16px 24px 48px;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}
.card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:16px;cursor:pointer;transition:.15s}
.card:hover{border-color:#2563eb;box-shadow:0 10px 26px rgba(37,99,235,.12);transform:translateY(-2px)}
.thumb{height:160px;border-radius:12px;background:linear-gradient(135deg,#eff6ff,#f1f5f9);display:flex;align-items:center;justify-content:center;font-size:52px;overflow:hidden}.thumb img{width:100%;height:100%;object-fit:cover;display:block}
.card h3{margin:12px 0 4px;font-size:17px}.en{color:#94a3b8;font-size:13px}
.tag{display:inline-block;background:#f1f5f9;border-radius:99px;padding:2px 9px;font-size:12px;margin:6px 4px 0 0;color:#475569}
.tag.real{background:#dbeafe;color:#1d4ed8;font-weight:700}
.card .code-actions{margin-top:12px}.code-actions{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin:14px 0}
.code-button,.code-tab{font:inherit;font-size:14px;font-weight:650;background:#fff;color:#1d4ed8;border:1px solid #bfdbfe;border-radius:9px;padding:7px 12px;cursor:pointer}
.code-button:hover,.code-tab:hover{background:#eff6ff}
#codeDialog{width:min(760px,calc(100% - 32px));max-height:calc(100% - 32px);border:1px solid #e2e8f0;border-radius:18px;padding:clamp(16px,4vw,24px);color:#0b1220;overscroll-behavior:contain}
#codeDialog::backdrop{background:rgba(15,23,42,.65)}
body:has(#codeDialog[open]){overflow:hidden}
.code-header,.code-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px}
.code-header h2{margin:0}.code-object{margin:4px 0 18px;color:#475569;overflow-wrap:anywhere}
.code-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}
.code-tab[aria-selected=true]{background:#2563eb;color:#fff;border-color:#2563eb}
.code-pane{background:#0f172a;color:#f1f5f9;border-radius:12px;padding:12px}
.code-toolbar{justify-content:flex-end;min-height:34px}.code-toolbar .code-button{border:0}
.code-pane pre{margin:0;padding:8px;max-height:46vh;overflow:auto;overscroll-behavior:contain;font-size:13px;line-height:1.55;tab-size:2}
.code-status{font-size:13px;margin:0}
body.modal-open{overflow:hidden}
.modal{position:fixed;inset:0;background:rgba(15,23,42,.6);display:none;align-items:center;justify-content:center;padding:16px;z-index:100;overscroll-behavior:contain}
.box{background:#fff;max-width:640px;width:100%;border-radius:18px;padding:22px;max-height:90vh;overflow:auto;overscroll-behavior:contain}
.viewer{position:relative;height:340px;border-radius:14px;background:radial-gradient(circle at 50% 40%,#ffffff,#eef2f7);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#64748b;overscroll-behavior:contain;touch-action:none}
.spin{font-size:84px;animation:spin 7s linear infinite}@keyframes spin{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
.closebtn{background:#2563eb;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-size:15px;cursor:pointer}
.fsbtn{position:absolute;top:10px;right:10px;z-index:5;background:rgba(15,23,42,.78);color:#fff;border:0;border-radius:99px;padding:8px 14px;font-size:13px;font-weight:700;cursor:pointer;backdrop-filter:blur(6px)}.fsbtn:hover{background:#2563eb}.viewer:fullscreen{height:100%;width:100%;border-radius:0;background:radial-gradient(circle at 50% 40%,#ffffff,#eef2f7)}.viewer.viewer-full{position:fixed;inset:0;height:100dvh;width:100vw;z-index:200;border-radius:0;background:radial-gradient(circle at 50% 40%,#ffffff,#eef2f7)}
model-viewer{width:100%;height:100%;--poster-color:transparent;touch-action:none;overscroll-behavior:contain}
.submitbtn{background:#2563eb;color:#fff;border:0;border-radius:99px;padding:8px 16px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap}
.form label{display:block;font-size:13px;font-weight:600;color:#334155;margin:14px 0 5px}
.form input[type=text],.form input[type=password],.form select,.form textarea{width:100%;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;font-size:15px;font-family:inherit;background:#fff}
.form .hint{font-size:12px;color:#94a3b8;margin-top:4px}
.checks{display:flex;flex-wrap:wrap;gap:8px}.checks label{display:flex;gap:5px;align-items:center;font-weight:500;margin:0;border:1px solid #e2e8f0;border-radius:99px;padding:6px 11px;cursor:pointer}
.dlbtn{background:none;border:0;color:#2563eb;font-size:15px;cursor:pointer;padding:0;text-decoration:underline}.agree{display:flex;gap:9px;align-items:flex-start;margin:16px 0;font-size:14px;line-height:1.55}.agree input{margin-top:3px;width:17px;height:17px;flex:none}.authbtns{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}.authbtns button:disabled{opacity:.45;cursor:not-allowed}.legalpage{max-width:820px;margin:auto;padding:36px 24px 64px;line-height:1.75}.legalpage h1{font-size:40px}.legalpage h2{margin-top:30px;font-size:21px}.legalpage p,.legalpage li{color:#334155}.hp{position:absolute;left:-9999px;opacity:0;height:0}
.adminwrap{max-width:900px;margin:auto;padding:24px}.objrow{display:flex;gap:12px;align-items:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:10px 14px;margin:8px 0}.objrow img{width:56px;height:56px;object-fit:cover;border-radius:8px;background:#f1f5f9;flex:none}.objrow .meta{flex:1;min-width:0}.objrow .meta b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.editbtn{background:#2563eb;color:#fff;border:0;border-radius:10px;padding:9px 16px;cursor:pointer;font-weight:700;flex:none}.adminsearch{display:flex;gap:8px;margin:12px 0}.adminsearch input{flex:1;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;font-size:15px;font-family:inherit}.subcard{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:18px;margin:14px 0}
.subcard img.photobig{width:100%;max-height:560px;object-fit:contain;background:#0f172a;border-radius:12px;display:block;margin:12px 0;cursor:zoom-in}.subcard img.photobig.zoom{max-height:none;cursor:zoom-out}.photobar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}.flagbtn{background:#d97706;color:#fff;border:0;border-radius:10px;padding:9px 16px;cursor:pointer;font-weight:700}.pstatus{border-radius:99px;padding:3px 11px;font-size:12px;font-weight:700;background:#fef9c3;color:#854d0e}.pstatus.approved{background:#dcfce7;color:#166534}.pstatus.rejected,.pstatus.flagged{background:#fee2e2;color:#991b1b}.adminbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}.logoutbtn{background:#0f172a;color:#fff;border:0;border-radius:10px;padding:9px 16px;cursor:pointer;font-weight:700}
.okbtn{background:#16a34a;color:#fff;border:0;border-radius:10px;padding:9px 16px;cursor:pointer;font-weight:700}
.nobtn{background:#dc2626;color:#fff;border:0;border-radius:10px;padding:9px 16px;cursor:pointer;font-weight:700;margin-left:8px}
footer{max-width:1100px;margin:auto;padding:28px 24px 36px;color:#94a3b8;font-size:13px;line-height:1.7;border-top:1px solid #e2e8f0}.footgrid{display:flex;flex-wrap:wrap;gap:24px;justify-content:space-between}.footbrand{max-width:520px}.footbrand b{color:#0f172a;font-size:16px}.foottag{color:#2563eb;font-weight:700}.footlinks{display:flex;flex-direction:column;gap:6px}.footlinks a,.footlang button{color:#2563eb;text-decoration:none;background:none;border:0;padding:0;font:inherit;cursor:pointer;text-align:left}.footlang{display:flex;gap:12px;align-items:flex-start}.footlang button.active{font-weight:800;text-decoration:underline}.copyright{margin-top:22px}
@media(max-width:640px){.sharebtn .sharelabel{display:none}.sharebtn{padding:7px 10px}nav{padding:10px 14px;gap:8px}.logo{font-size:16px;white-space:nowrap}.navlink{display:none}.navright{gap:8px}.langswitch button{padding:6px 9px;font-size:12px}.search-shortcut{padding:6px 10px}.searchbar{flex-wrap:wrap;border-radius:24px}.searchbar input{flex-basis:100%}.searchbar select{border-left:0;flex:1;max-width:none}.stats{grid-template-columns:repeat(2,1fr)}}

body.admin-page .hero,body.admin-page .stats,body.admin-page .count,body.admin-page #grid,body.admin-page #galleryHeading,body.admin-page .search-shortcut,body.admin-page .sharebtn,body.admin-page .submitbtn,body.admin-page footer{display:none!important}
body.admin-page .adminwrap{max-width:1100px}
.objtablewrap{overflow:auto;border:1px solid #e2e8f0;border-radius:12px;background:#fff}
.objtable{width:100%;border-collapse:collapse;font-size:13px}
.objtable th{text-align:left;color:#64748b;font-size:12px;font-weight:700;padding:8px;border-bottom:1px solid #e2e8f0;background:#f8fafc;white-space:nowrap}
.objtable td{padding:5px 8px;border-bottom:1px solid #f1f5f9;vertical-align:middle;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px}
.objtable tr:last-child td{border-bottom:0}
.objtable tr:hover td{background:#f8fafc}
.objtable img{width:36px;height:36px;object-fit:cover;border-radius:6px;background:#f1f5f9;display:block}
.objtable .editbtn{padding:5px 12px;font-size:13px}
@media(max-width:760px){.objtable .hide-sm{display:none}}
</style></head><body>
<header class="site-header"><nav><div class="logo" id="logo"></div><div class="navright"><div class="navlink" id="navlink"></div>
<button class="search-shortcut" id="searchShortcut" type="button"></button>
<button class="sharebtn" id="shareOpen" type="button"></button>
<button class="submitbtn" id="submitOpen" type="button"></button>
<div class="langswitch" id="langswitch">
<button data-lang="en">EN</button><button data-lang="zh-Hant">繁體</button><button data-lang="zh-Hans">簡體</button>
</div><span id="authArea"></span></div></nav></header>
<section class="hero">
<div class="badge" id="badge"></div>
<h1><span id="h1a"></span><span class="blue" id="h1b"></span></h1>
<p class="sub" id="sub"></p>
<div class="searchbar">
<input id="q">
<select id="sel"></select>
<button class="searchbtn" id="searchBtn"></button>
</div>
<div class="nlchips" id="nlChips" aria-live="polite"></div>
<div class="trending" id="trending"></div>
</section>
<section class="stats">
<div class="stat"><b id="sObj">–</b><span id="sObjLabel"></span></div>
<div class="stat"><b id="sCat">–</b><span id="sCatLabel"></span></div>
<div class="stat"><b id="sTheme">–</b><span id="sThemeLabel"></span></div>
<div class="stat"><b id="sGlb">–</b><span id="sGlbLabel"></span></div>
</section>
<h2 id="galleryHeading" style="position:absolute;left:-9999px">Hong Kong 3D assets</h2><div class="count" id="count" aria-live="polite"></div>
<main class="grid" id="grid"></main>
<section class="adminwrap" id="adminSection" style="display:none"></section>
<footer id="footer"></footer>
<div class="modal" id="submitModal"><div class="box"><div id="submitBox"></div></div></div>
<div class="modal" id="modal"><div class="box" id="box"></div></div>
<div class="modal" id="authModal"><div class="box" id="authBox"></div></div>
<div class="modal" id="shareModal"><div class="box" id="shareBox"></div></div>
<dialog id="codeDialog" aria-labelledby="codeTitle"></dialog>
<script>
const API="https://hk-3d-objects-api.taigu3103.workers.dev";
const ICON={transport:"🚕",food:"🧋",street:"🏮",culture:"🀄",buildings:"🏢",convenience:"🏪"};
const I18N={
"en":{
 title:"Hong Kong 3D Asset Database — Find the 3D asset you want",
 metaDesc:"A 3D asset database of common Hong Kong objects: cha chaan teng, convenience stores, transport, street and culture.",
 logoA:"Hong Kong ",logoB:"3D",nav:"Asset database",siteName:"Hong Kong 3D Asset Database",tagline:"Find the 3D asset you want",contact:"Contact",
 loading:"Loading…",badgeIndexed:"● {n} assets indexed",
 h1a:"Find the 3D asset",h1b:"you want.",
 sub:"Search 3D assets of everyday Hong Kong objects — cha chaan teng, convenience stores, transport, street and culture. Tap to view, rotate and download.",
 placeholder:"Ask naturally: drinks at a cha chaan teng, vehicles, campus buildings…",
 understood:"Understood as",searching:"Searching…",aiSearch:"AI search",keywordSearch:"Keyword search",clearSearch:"Clear",
 concepts:{drink:"Drink",food:"Food",vehicle:"Vehicle","campus-building":"Campus building",building:"Building",street:"Street object",convenience:"Convenience store",emergency:"Emergency",culture:"Culture"},
 allFilter:"All categories & themes",search:"Search",trending:"Trending:",
 trend:[{label:"Cha chaan teng",theme:"cha-chaan-teng"},{label:"Fire truck",q:"fire"},{label:"Milk tea cup",q:"milk tea"},{label:"Convenience store",theme:"convenience-store"},{label:"Transport",theme:"transport"}],
 statAssets:"3D assets",statCategories:"Categories",statThemes:"Themes",statGlb:"Real GLB models",
 count:"Showing {shown} of {total}",noResults:"No results. Try another keyword.",
 real3d:"Real 3D",
 showCode:"Show code",copyCode:"Copy",codeCopied:"Copied!",codeCopyFail:"Copy failed. Select the code to copy it manually.",directGlb:"Direct GLB URL",parametricJson:"Parametric JSON",codeUnavailable:"No model file is available yet.",
 footer:"Objects tagged “Real 3D” can be dragged to rotate, zoomed and downloaded as GLB. The Black & White milk tea cup is a real scan, the fire truck is a stylised reconstruction, and most others are stylised procedural models, not scan-accurate. API: hk-3d-objects-api.taigu3103.workers.dev",
 fullscreen:"⛶ Fullscreen",exitFullscreen:"✕ Exit fullscreen",downloadGlb:"Download GLB",downloadUsdz:"Download USDZ (iPhone AR)",
 noModel:"No model file yet — preview placeholder",
 author:"Author",licence:"Licence",tags:"Tags",close:"Close",loadFail:"Failed to load: ",signTitle:"Customise sign text",signEn:"English name",signZh:"Chinese name",signLeft:"Left numbers",signRight:"Right numbers",signApply:"Apply to 3D preview",signNote:"Preview only: the downloaded GLB keeps the original text. Regenerate with build.py for a custom file.",
 share:"Share",shareAsset:"Share this asset",shareSite:"Share this site",copyLink:"Copy link",copied:"Link copied",igCopied:"Link copied — paste it in Instagram",copyFail:"Copy failed, please copy the link manually",moreShare:"More",submit:"Submit",login:"Login",logout:"Logout",adminLink:"Admin",submitTitle:"Submit a 3D asset",submitNote:"Submissions are reviewed before publishing. Only upload models you made or have rights to share.",
 fName:"Name (English)",fTitleZh:"Name (Chinese)",fCategory:"Category",fThemes:"Themes",fDesc:"Description",fTags:"Tags (comma separated)",fAuthor:"Author",fLicence:"Licence",fModel:"GLB model file (max 20MB)",fPreview:"Preview image JPG/PNG/WebP (max 5MB, optional)",
 submitSend:"Submit for review",submitting:"Uploading…",submitOk:"Submitted! It will appear after review.",submitFail:"Submission failed: ",terms:"Terms of Service",privacy:"Privacy Policy",createAccount:"Join Beta waitlist",waitlistPending:"Beta waitlist — pending approval",waitlistApproved:"Beta member",waitlistNote:"You are on the Beta waitlist. Downloads, comments and AI create unlock after admin approval.",haveAccount:"I already have an account",loginRequired:"Log in to download",loginRequiredNote:"Beta waitlist: create an account to join the waitlist. Downloads unlock after admin approval.",agreeA:"I agree to the ",agreeAnd:" and ",agreeB:".",downloading:"Preparing download…",downloadFail:"Download failed: ",comments:"Comments",commentEmpty:"No comments yet. Be the first!",commentPlaceholder:"Write a comment…",commentPost:"Post comment",commentLogin:"Log in to comment",commentPosting:"Posting…",commentFail:"Comment failed: ",commentDelete:"Delete",commentCount:"{n} comments",
 commentLoginNote:"Create an account to join the Beta waitlist. You can post comments after admin approval.",
 categories:{transport:"Transport",food:"Food",street:"Street",culture:"Culture",buildings:"Buildings",convenience:"Convenience store",campus:"Campus",furniture:"Furniture","convenience-store":"Convenience store"},
 themes:{"cha-chaan-teng":"Cha chaan teng","convenience-store":"Convenience store",transport:"Transport",street:"Street",bakery:"Bakery","yum-cha":"Yum cha",culture:"Culture",festivals:"Festivals",housing:"Public housing life","street-food":"Street food",emergency:"Emergency services",campus:"Campus",food:"Food",furniture:"Furniture",mtr:"MTR",science:"Science"},
 authors:{"Muse (procedural)":"Muse (procedural)","Muse (procedural from Routing photos)":"Muse (procedural, from Routing photos)","Routing":"Routing"},
 licences:{"stylised procedural model, check before commercial use":"Stylised procedural model; check before commercial use","stylised procedural model from own photos, check before commercial use":"Stylised procedural model from own photos; check before commercial use","own scan":"Own scan"},
 tagLabels:{"fire-truck":"fire truck",rescue:"rescue",emergency:"emergency","消防":"fire services",procedural:"procedural",stylised:"stylised",F2541:"F2541","milk-tea":"milk tea",cup:"cup",scan:"scan","object-capture":"object capture","cha-chaan-teng":"cha chaan teng",octopus:"Octopus",atm:"ATM",magazines:"magazines",siumai:"siu mai",fishballs:"fish balls",sausagebun:"sausage bun",cannedcoffee:"canned coffee",bottledtea:"bottled tea",cupnoodles:"cup noodles",sandwich:"sandwich",onigiri:"onigiri",slurpee:"Slurpee",lantern:"lantern",lion:"lion dance",temple:"temple",tonglau:"tong lau",housing:"housing",bag:"bag",mahjong:"mahjong",steamer:"steamer",milktea:"milk tea",bun:"bun",eggtart:"egg tart",booth:"booth",neon:"neon",scaffold:"scaffolding",junk:"junk boat",ferry:"ferry",mtr:"MTR",tram:"tram",bus:"bus",taxi:"taxi"},
 descriptions:{14:"The green prosperity tile, bamboo-backed and ready to be slammed down in triumph.",
 20:"A glowing red lantern with a gold good-fortune character and tassels, hung for the festival night.",
 33:"Real object-capture scan of a cha chaan teng milk tea cup, cleaned and downloadable as GLB and USDZ. The smeared back logo and melted handle need a rescan to fix.",
 34:"Stylised procedural 3D reconstruction from 6 photos: Sprinter cab, red and yellow livery, rescue lettering, roller shutters, rear ladder, chevrons and plate F2541. Not photogrammetry and not scan-accurate."}
},
"zh-Hant":{
 title:"香港 3D 資產資料庫 — 找到你想要的 3D 資產",
 metaDesc:"香港常見物件 3D 資產資料庫：茶餐廳、便利店、交通、街道與文化。",
 logoA:"香港",logoB:"3D",nav:"資產資料庫",siteName:"香港 3D 資產資料庫",tagline:"搵你要嘅 3D 資產",contact:"聯絡",
 loading:"載入中…",badgeIndexed:"● 已索引 {n} 件資產",
 h1a:"搵你要嘅",h1b:"3D 資產",
 sub:"搜尋香港常見物件的 3D 資產——茶餐廳、便利店、交通、街道與文化，點按即可查看、旋轉與下載。",
 placeholder:"用自然語言搜尋：茶餐廳飲嘢、交通工具、校園建築…",
 understood:"理解為",searching:"搜尋中…",aiSearch:"AI 搜尋",keywordSearch:"關鍵字搜尋",clearSearch:"清除",
 concepts:{drink:"飲品",food:"食物",vehicle:"交通工具","campus-building":"校園建築",building:"建築",street:"街道物件",convenience:"便利店",emergency:"緊急服務",culture:"文化"},
 allFilter:"全部類別與主題",search:"搜尋",trending:"熱門：",
 trend:[{label:"茶餐廳",theme:"cha-chaan-teng"},{label:"消防車",q:"消防"},{label:"奶茶杯",q:"奶茶"},{label:"便利店",theme:"convenience-store"},{label:"交通",theme:"transport"}],
 statAssets:"3D 資產",statCategories:"類別",statThemes:"主題",statGlb:"真 GLB 模型",
 count:"共 {total} 件，顯示 {shown} 件",noResults:"沒有結果，請試其他關鍵字。",
 real3d:"真 3D",
 footer:"有「真 3D」標籤的物件可以拖動旋轉、縮放並下載 GLB。黑白奶茶杯是真掃描，消防車是風格化重組，其餘多數是風格化程序模型，並非掃描精確版。API：hk-3d-objects-api.taigu3103.workers.dev",
 fullscreen:"⛶ 全螢幕",exitFullscreen:"✕ 退出全螢幕",downloadGlb:"下載 GLB",downloadUsdz:"下載 USDZ（iPhone AR）",
 noModel:"未有模型檔案，暫為預覽佔位",
 author:"作者",licence:"授權",tags:"標籤",close:"關閉",loadFail:"載入失敗：",signTitle:"自訂路牌文字",signEn:"英文名",signZh:"中文名",signLeft:"左邊號碼",signRight:"右邊號碼",signApply:"套用到 3D 預覽",signNote:"只改預覽：下載嘅 GLB 保持原字。要自訂檔案用 build.py 重新生成。",
 showCode:"顯示程式碼",copyCode:"複製",codeCopied:"已複製！",codeCopyFail:"複製失敗，請選取程式碼後手動複製。",directGlb:"GLB 直接連結",parametricJson:"參數化 JSON",codeUnavailable:"暫未有模型檔案。",
 share:"分享",shareAsset:"分享呢件資產",shareSite:"分享呢個網站",copyLink:"複製連結",copied:"已複製連結",igCopied:"已複製連結，貼去 Instagram 就得",copyFail:"複製失敗，請手動複製連結",moreShare:"更多",submit:"提交",login:"登入",logout:"登出",adminLink:"管理",submitTitle:"提交 3D 資產",submitNote:"提交會先經審核才公開。只可上載你自己製作或有權分享的模型。",
 fName:"名稱（英文）",fTitleZh:"名稱（中文）",fCategory:"類別",fThemes:"主題",fDesc:"描述",fTags:"標籤（逗號分隔）",fAuthor:"作者",fLicence:"授權",fModel:"GLB 模型檔案（最大 20MB）",fPreview:"預覽圖 JPG/PNG/WebP（最大 5MB，可選）",
 submitSend:"提交審核",submitting:"上載中…",submitOk:"已提交！審核後會公開。",submitFail:"提交失敗：",terms:"服務條款",privacy:"私隱政策",createAccount:"加入 Beta waitlist",waitlistPending:"Beta waitlist 審核中",waitlistApproved:"Beta 會員",waitlistNote:"你已加入 Beta waitlist。管理員批准後先可以用下載、留言同 AI 整物件。",haveAccount:"我已有帳戶",loginRequired:"登入先可以下載",loginRequiredNote:"Beta waitlist：建立帳戶加入等候名單，管理員批准後先可以下載。",agreeA:"我同意",agreeAnd:"及",agreeB:"。",downloading:"準備下載中…",downloadFail:"下載失敗：",comments:"留言",commentEmpty:"未有留言，做第一個！",commentPlaceholder:"寫低你嘅留言…",commentPost:"發表留言",commentLogin:"登入先可以留言",commentPosting:"發表中…",commentFail:"留言失敗：",commentDelete:"刪除",commentCount:"{n} 則留言",
 commentLoginNote:"建立帳戶加入 Beta 等候名單，管理員批准後就可以發表留言。",
 categories:{transport:"交通",food:"食物",street:"街道",culture:"文化",buildings:"建築",convenience:"便利店",campus:"校園",furniture:"傢俬","convenience-store":"便利店"},
 themes:{"cha-chaan-teng":"茶餐廳","convenience-store":"便利店",transport:"交通",street:"街道",bakery:"麵包店","yum-cha":"飲茶",culture:"文化",festivals:"節慶",housing:"屋邨生活","street-food":"街頭小食",emergency:"緊急服務",campus:"校園",food:"食物",furniture:"傢俬",mtr:"港鐵",science:"科學"},
 authors:{"Muse (procedural)":"Muse（程序生成）","Muse (procedural from Routing photos)":"Muse（按 Routing 照片程序生成）","Routing":"Routing"},
 licences:{"stylised procedural model, check before commercial use":"風格化程序模型，商用前請先確認","stylised procedural model from own photos, check before commercial use":"按自有照片製作的風格化程序模型，商用前請先確認","own scan":"自有掃描"},
 tagLabels:{"fire-truck":"消防車",rescue:"救援",emergency:"緊急","消防":"消防",procedural:"程序生成",stylised:"風格化",F2541:"F2541","milk-tea":"奶茶",cup:"杯",scan:"掃描","object-capture":"物件擷取","cha-chaan-teng":"茶餐廳",octopus:"八達通",atm:"自動櫃員機",magazines:"雜誌",siumai:"燒賣",fishballs:"魚蛋",sausagebun:"腸仔包",cannedcoffee:"罐裝咖啡",bottledtea:"樽裝茶",cupnoodles:"杯麵",sandwich:"三文治",onigiri:"飯糰",slurpee:"思樂冰",lantern:"燈籠",lion:"舞獅",temple:"廟宇",tonglau:"唐樓",housing:"屋邨",bag:"袋",mahjong:"麻雀",steamer:"蒸籠",milktea:"奶茶",bun:"包",eggtart:"蛋撻",booth:"卡位",neon:"霓虹",scaffold:"竹棚",junk:"帆船",ferry:"渡輪",mtr:"港鐵",tram:"電車",bus:"巴士",taxi:"的士"},
 descriptions:{
 1:"市區紅色的士，銀色車頂加車頂燈牌，在港島或九龍隨處可截停。",
 2:"上下兩層車窗，車頭有路線牌，專跑過海路線。",
 3:"窄身綠色雙層電車，自 1904 年在港島北岸行駛，鈴聲不絕。",
 4:"銀色車身、紅色條紋、集電弓升起，是日常通勤的主力。",
 5:"綠白相間的渡輪，船身有星號，自 1888 年橫渡維多利亞港。",
 6:"木船身配紅色硬帆，是每張香港明信片上的剪影。",
 7:"竹竿綁紮加綠色圍網沿外牆攀升，搭棚本身就是工藝。",
 8:"粉紅霓虹的垂直大排檔招牌，旁邊是發光的茶餐廳。",
 9:"綠色膠面長椅、防火膠枱面、瓷磚牆加餐牌板，經典卡位。",
 10:"金黃蛋漿配酥皮撻殼，剛出爐還帶暖。",
 11:"脆皮甜包，中間夾一片慢慢融化的牛油。",
 12:"絲襪奶茶裝在厚瓷杯裡，熱氣裊裊。",
 13:"層層竹蒸籠，頂層放燒賣，籠蓋擱在一旁。",
 14:"綠色「發」字麻雀牌，竹背底，準備大力拍枱食糊。",
 15:"紅白藍條紋編織袋，從街市買餸到搬屋甚麼都載過。",
 16:"整幢窗戶、露台與冷氣機的板式大廈，坐落在商場平台上。",
 17:"有露台的唐樓，樓下是店舖，掛著直式招牌。",
 18:"紅柱、瓦頂飛簷，門前有燈籠與香火。",
 19:"大眼睛、額頭有鏡、白鬍鬚，準備迎接新春鑼鼓。",
 20:"發光的紅燈籠，寫上金色「福」字配流蘇，為節日夜晚而掛。",
 21:"藍紅相間的冰沙旋紋，圓頂蓋下插著匙羹飲管。",
 22:"紫菜包著的三角形飯糰，正面貼了三文魚標籤。",
 23:"三角形三文治，夾生菜、火腿與雞蛋，是外賣經典。",
 24:"海鮮杯麵，掀開蓋子，筷子夾起第一箸麵。",
 25:"膠樽檸檬茶，從雪櫃拿出來冰涼透心。",
 26:"黑色罐裝咖啡配拉環頂，是自動售賣機的燃料。",
 27:"軟包夾香腸，上面擠了之字形醬汁。",
 28:"咖喱魚蛋串在竹籤上，豎放在紙杯裡。",
 29:"六粒豬肉燒賣放在外賣盒裡，頂有蟹籽，筷子已就位。",
 30:"門邊三層斜架放滿週刊——八卦、美食、旅遊、漫畫。",
 31:"螢幕、鍵盤、插卡口與出鈔口，街角的現金機。",
 32:"拍卡，聽到嗶一聲：車費已付，餘額顯示在螢幕上。",
 33:"茶餐廳奶茶杯的真實物件擷取掃描，已清理，可下載 GLB 與 USDZ。杯背標誌模糊與手柄變形需重新掃描才能修復。",
 34:"按 6 張照片程序生成的風格化三維重組：客貨車車頭、紅黃塗裝、救援字樣、捲閘、車尾梯、斜紋與車牌 F2541。並非攝影測量，亦非掃描精確版。"}
},
"zh-Hans":{
 title:"香港 3D 资产资料库 — 找到你想要的 3D 资产",
 metaDesc:"香港常见物件 3D 资产资料库：茶餐厅、便利店、交通、街道与文化。",
 logoA:"香港",logoB:"3D",nav:"资产资料库",siteName:"香港 3D 资产资料库",tagline:"找到你想要的 3D 资产",contact:"联系",
 loading:"加载中…",badgeIndexed:"● 已索引 {n} 件资产",
 h1a:"找到你想要的",h1b:"3D 资产。",
 sub:"搜索香港常见物件的 3D 资产——茶餐厅、便利店、交通、街道与文化，点击即可查看、旋转与下载。",
 placeholder:"用自然语言搜索：茶餐厅喝的、交通工具、校园建筑…",
 understood:"理解为",searching:"搜索中…",aiSearch:"AI 搜索",keywordSearch:"关键词搜索",clearSearch:"清除",
 concepts:{drink:"饮品",food:"食物",vehicle:"交通工具","campus-building":"校园建筑",building:"建筑",street:"街道物件",convenience:"便利店",emergency:"应急服务",culture:"文化"},
 allFilter:"全部类别与主题",search:"搜索",trending:"热门：",
 trend:[{label:"茶餐厅",theme:"cha-chaan-teng"},{label:"消防车",q:"消防"},{label:"奶茶杯",q:"奶茶"},{label:"便利店",theme:"convenience-store"},{label:"交通",theme:"transport"}],
 statAssets:"3D 资产",statCategories:"类别",statThemes:"主题",statGlb:"真 GLB 模型",
 count:"共 {total} 件，显示 {shown} 件",noResults:"没有结果，请试其他关键词。",
 real3d:"真 3D",
 footer:"有「真 3D」标签的物件可以拖动旋转、缩放并下载 GLB。黑白奶茶杯是真扫描，消防车是风格化重组，其余多数是风格化程序模型，并非扫描精确版。API：hk-3d-objects-api.taigu3103.workers.dev",
 fullscreen:"⛶ 全屏",exitFullscreen:"✕ 退出全屏",downloadGlb:"下载 GLB",downloadUsdz:"下载 USDZ（iPhone AR）",
 noModel:"暂无模型文件，仅为预览占位",
 author:"作者",licence:"授权",tags:"标签",close:"关闭",loadFail:"加载失败：",signTitle:"自定义路牌文字",signEn:"英文名",signZh:"中文名",signLeft:"左边号码",signRight:"右边号码",signApply:"应用到 3D 预览",signNote:"只改预览：下载的 GLB 保持原字。要自定义文件用 build.py 重新生成。",
 showCode:"显示代码",copyCode:"复制",codeCopied:"已复制！",codeCopyFail:"复制失败，请选中代码后手动复制。",directGlb:"GLB 直接链接",parametricJson:"参数化 JSON",codeUnavailable:"暂时没有模型文件。",
 share:"分享",shareAsset:"分享这件资产",shareSite:"分享这个网站",copyLink:"复制链接",copied:"已复制链接",igCopied:"已复制链接，贴到 Instagram 即可",copyFail:"复制失败，请手动复制链接",moreShare:"更多",submit:"提交",login:"登录",logout:"登出",adminLink:"管理",submitTitle:"提交 3D 资产",submitNote:"提交会先经审核才公开。只可上传你自己制作或有权分享的模型。",
 fName:"名称（英文）",fTitleZh:"名称（中文）",fCategory:"类别",fThemes:"主题",fDesc:"描述",fTags:"标签（逗号分隔）",fAuthor:"作者",fLicence:"授权",fModel:"GLB 模型文件（最大 20MB）",fPreview:"预览图 JPG/PNG/WebP（最大 5MB，可选）",
 submitSend:"提交审核",submitting:"上传中…",submitOk:"已提交！审核后会公开。",submitFail:"提交失败：",terms:"服务条款",privacy:"隐私政策",createAccount:"加入 Beta waitlist",waitlistPending:"Beta waitlist 审核中",waitlistApproved:"Beta 会员",waitlistNote:"你已加入 Beta waitlist。管理员批准后才可使用下载、留言和 AI 做物件。",haveAccount:"我已有账户",loginRequired:"登录后才可下载",loginRequiredNote:"Beta waitlist：创建账户加入等候名单，管理员批准后才可下载。",agreeA:"我同意",agreeAnd:"及",agreeB:"。",downloading:"准备下载中…",downloadFail:"下载失败：",comments:"留言",commentEmpty:"暂无留言，来做第一个！",commentPlaceholder:"写下你的留言…",commentPost:"发表留言",commentLogin:"登录后才可留言",commentPosting:"发表中…",commentFail:"留言失败：",commentDelete:"删除",commentCount:"{n} 条留言",
 commentLoginNote:"创建账户加入 Beta 等候名单，管理员批准后即可发表留言。",
 categories:{transport:"交通",food:"食物",street:"街道",culture:"文化",buildings:"建筑",convenience:"便利店",campus:"校园",furniture:"家具","convenience-store":"便利店"},
 themes:{"cha-chaan-teng":"茶餐厅","convenience-store":"便利店",transport:"交通",street:"街道",bakery:"面包店","yum-cha":"饮茶",culture:"文化",festivals:"节庆",housing:"屋邨生活","street-food":"街头小食",emergency:"应急服务",campus:"校园",food:"食物",furniture:"家具",mtr:"港铁",science:"科学"},
 authors:{"Muse (procedural)":"Muse（程序生成）","Muse (procedural from Routing photos)":"Muse（按 Routing 照片程序生成）","Routing":"Routing"},
 licences:{"stylised procedural model, check before commercial use":"风格化程序模型，商用前请先确认","stylised procedural model from own photos, check before commercial use":"按自有照片制作的风格化程序模型，商用前请先确认","own scan":"自有扫描"},
 tagLabels:{"fire-truck":"消防车",rescue:"救援",emergency:"应急","消防":"消防",procedural:"程序生成",stylised:"风格化",F2541:"F2541","milk-tea":"奶茶",cup:"杯",scan:"扫描","object-capture":"物件捕捉","cha-chaan-teng":"茶餐厅",octopus:"八达通",atm:"自动柜员机",magazines:"杂志",siumai:"烧卖",fishballs:"鱼蛋",sausagebun:"肠仔包",cannedcoffee:"罐装咖啡",bottledtea:"瓶装茶",cupnoodles:"杯面",sandwich:"三文治",onigiri:"饭团",slurpee:"思乐冰",lantern:"灯笼",lion:"舞狮",temple:"庙宇",tonglau:"唐楼",housing:"屋邨",bag:"袋",mahjong:"麻雀",steamer:"蒸笼",milktea:"奶茶",bun:"包",eggtart:"蛋挞",booth:"卡位",neon:"霓虹",scaffold:"竹棚",junk:"帆船",ferry:"渡轮",mtr:"港铁",tram:"电车",bus:"巴士",taxi:"的士"},
 descriptions:{
 1:"市区红色的士，银色车顶加车顶灯牌，在港岛或九龙随处可拦停。",
 2:"上下两层车窗，车头有路线牌，专跑过海路线。",
 3:"窄身绿色双层电车，自 1904 年在港岛北岸行驶，铃声不绝。",
 4:"银色车身、红色条纹、集电弓升起，是日常通勤的主力。",
 5:"绿白相间的渡轮，船身有星号，自 1888 年横渡维多利亚港。",
 6:"木船身配红色硬帆，是每张香港明信片上的剪影。",
 7:"竹竿绑扎加绿色围网沿外墙攀升，搭棚本身就是工艺。",
 8:"粉红霓虹的垂直大排档招牌，旁边是发光的茶餐厅。",
 9:"绿色胶面长椅、防火胶桌面、瓷砖墙加餐牌板，经典卡位。",
 10:"金黄蛋浆配酥皮挞壳，刚出炉还带暖。",
 11:"脆皮甜包，中间夹一片慢慢融化的黄油。",
 12:"丝袜奶茶装在厚瓷杯里，热气袅袅。",
 13:"层层竹蒸笼，顶层放烧卖，笼盖搁在一旁。",
 14:"绿色「发」字麻雀牌，竹背底，准备大力拍桌胡牌。",
 15:"红白蓝条纹编织袋，从街市买菜到搬家什么都载过。",
 16:"整幢窗户、露台与空调机的板式大厦，坐落在商场平台上。",
 17:"有露台的唐楼，楼下是店铺，挂着竖式招牌。",
 18:"红柱、瓦顶飞檐，门前有灯笼与香火。",
 19:"大眼睛、额头有镜、白胡子，准备迎接新春锣鼓。",
 20:"发光的红灯笼，写上金色「福」字配流苏，为节日夜晚而挂。",
 21:"蓝红相间的冰沙旋纹，圆顶盖下插着勺子吸管。",
 22:"紫菜包着的三角形饭团，正面贴了三文鱼标签。",
 23:"三角形三文治，夹生菜、火腿与鸡蛋，是外卖经典。",
 24:"海鲜杯面，掀开盖子，筷子夹起第一筷面。",
 25:"塑料瓶柠檬茶，从冰箱拿出来冰凉透心。",
 26:"黑色罐装咖啡配拉环顶，是自动售卖机的燃料。",
 27:"软包夹香肠，上面挤了之字形酱汁。",
 28:"咖喱鱼蛋串在竹签上，竖放在纸杯里。",
 29:"六粒猪肉烧卖放在外卖盒里，顶有蟹籽，筷子已就位。",
 30:"门边三层斜架放满周刊——八卦、美食、旅游、漫画。",
 31:"屏幕、键盘、插卡口与出钞口，街角的现金机。",
 32:"拍卡，听到哔一声：车费已付，余额显示在屏幕上。",
 33:"茶餐厅奶茶杯的真实物件捕捉扫描，已清理，可下载 GLB 与 USDZ。杯背标志模糊与手柄变形需重新扫描才能修复。",
 34:"按 6 张照片程序生成的风格化三维重组：客货车车头、红黄涂装、救援字样、卷闸、车尾梯、斜纹与车牌 F2541。并非摄影测量，亦非扫描精确版。"}
}};
const TITLE_HANS={34:"消防处救援车 F2541",33:"黑白奶茶杯（真扫描）",32:"八达通读卡器",31:"自动柜员机",30:"杂志架",29:"烧卖",28:"鱼蛋",27:"肠仔包",26:"罐装咖啡",25:"瓶装茶",24:"杯面",23:"三文治",22:"饭团",21:"思乐冰",20:"中秋灯笼",19:"舞狮头",18:"天后庙",17:"唐楼",16:"公共屋邨",15:"红白蓝袋",14:"麻雀牌",13:"蒸笼",12:"港式奶茶",11:"菠萝包",10:"蛋挞",9:"茶餐厅卡位",8:"霓虹招牌",7:"竹棚",6:"帆船",5:"天星小轮",4:"港铁列车",3:"电车",2:"双层巴士",1:"红色的士"};
function detectLang(){
  const urlLang=new URLSearchParams(location.search).get("lang");if(urlLang&&I18N[urlLang])return urlLang;
  try{const saved=localStorage.getItem("hk3d-lang");if(saved&&I18N[saved])return saved;}catch(e){}
  const nav=(navigator.language||"en").toLowerCase();
  if(nav.startsWith("zh"))return /hans|cn|sg|my/.test(nav)?"zh-Hans":"zh-Hant";
  return "en";
}
let lang=detectLang();
let all=[],cats=[],themesList=[],loaded=false;
let nlResults=null,nlInterpreted=null,nlQuery="",nlSeq=0;
const t=()=>I18N[lang];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(s,vals)=>s.replace(/\\{(\\w+)\\}/g,(m,k)=>vals[k]??m);
const legacyNames=${JSON.stringify(LEGACY_NAMES)};
const legacyTitle=x=>legacyNames[x.id]===x.name?TITLE_HANS[x.id]:"";
const objName=x=>lang==="en"?x.name:(lang==="zh-Hans"?(legacyTitle(x)||x.title_zh||x.name):(x.title_zh||x.name));
const objDesc=x=>(legacyNames[x.id]===x.name?t().descriptions[x.id]:"")||x.description||"";
const catLabel=c=>t().categories[c]||c;
const themeLabel=th=>t().themes[th]||th;
const canonSlug=s=>({convenience:"convenience-store"}[s]||s);
function objectTagLabels(x){
  const seenSlug=new Set(),seenLabel=new Set(),out=[];
  const push=(slug,label)=>{const cs=canonSlug(String(slug||"").trim());if(!cs||!label)return;const lk=String(label).trim().toLowerCase();if(seenSlug.has(cs)||seenLabel.has(lk))return;seenSlug.add(cs);seenLabel.add(lk);out.push(label);};
  push(x.category,catLabel(x.category));
  String(x.themes||"").split(",").forEach(th=>push(th,themeLabel(String(th).trim())));
  return out;
}
const isGlb=x=>String(x.model_url||"").split(/[?#]/)[0].toLowerCase().endsWith(".glb");
function canDownload(x){
  try{
    const u=new URL(x.model_url);
    return isGlb(x)&&((u.origin==="https://hk-3d-objects-web.taigu3103.workers.dev"&&u.pathname.startsWith("/media/models/"))
      ||(u.origin==="__HK3D_LINKED_ASSET_ORIGIN__"&&u.pathname.startsWith("/models/")&&!u.pathname.slice(8).includes("/")));
  }catch(e){return false;}
}
function applyLang(){
  const d=t();
  document.documentElement.lang=lang;
  document.title=d.title;
  metaDesc.setAttribute("content",d.metaDesc);
  logo.innerHTML=LOGO_SVG+"<span style='color:inherit'>"+esc(d.logoA)+"<span>"+esc(d.logoB)+"</span></span>";
  shareOpen.innerHTML=SHARE_ICON+"<span class='sharelabel'>"+esc(d.share)+"</span>";shareOpen.setAttribute("aria-label",d.share);shareOpen.title=d.share;
  navlink.textContent=d.nav;
  h1a.textContent=d.h1a;h1b.textContent=d.h1b;sub.textContent=d.sub;
  q.placeholder=d.placeholder;
  searchBtn.textContent=d.search;
  searchShortcut.textContent=d.search;
  submitOpen.textContent=d.submit;
  if(typeof renderAuthArea==="function")renderAuthArea();
  sObjLabel.textContent=d.statAssets;sCatLabel.textContent=d.statCategories;
  sThemeLabel.textContent=d.statThemes;sGlbLabel.textContent=d.statGlb;
  footer.innerHTML='<div class="footgrid"><div class="footbrand"><b>'+esc(d.siteName)+'</b><div class="foottag">'+esc(d.tagline)+'</div><p>'+esc(d.footer)+'</p></div>'
  +'<nav class="footlinks"><a href="/vibe?lang='+lang+'">'+esc(lang==="en"?"3D creation studio":lang==="zh-Hant"?"3D 創作工作室":"3D 创作工作室")+'</a><a href="/temple">'+esc(lang==="en"?"Tin Hau Fortune":lang==="zh-Hant"?"天后廟求籤":"天后庙求签")+'</a><a href="/metro-sim?play=1&v=metro4">'+esc(lang==="en"?"Metro Simulator":lang==="zh-Hant"?"地鐵模擬器":"地铁模拟器")+'</a><a href="/connect">'+esc(lang==="en"?"Connect your AI agent":lang==="zh-Hant"?"連接你的 AI agent":"连接你的 AI agent")+'</a><a href="/api-docs">API</a><a href="/terms?lang='+lang+'">'+esc(d.terms)+'</a><a href="/privacy?lang='+lang+'">'+esc(d.privacy)+'</a><a href="/submit?lang='+lang+'">'+esc(d.submit)+'</a><a href="mailto:taigu3103@gmail.com">'+esc(d.contact)+': taigu3103@gmail.com</a></nav>'
  +'<div class="footlang"><button data-footlang="en">EN</button><button data-footlang="zh-Hant">繁體</button><button data-footlang="zh-Hans">簡體</button></div></div>'
  +'<div class="copyright">© 2026 '+esc(d.siteName)+'</div>';
  footer.querySelectorAll("[data-footlang]").forEach(b=>{b.classList.toggle("active",b.dataset.footlang===lang);b.addEventListener("click",()=>{lang=b.dataset.footlang;try{localStorage.setItem("hk3d-lang",lang);const u=new URL(location.href);u.searchParams.set("lang",lang);history.replaceState(null,"",u);}catch(e){}applyLang();});});
  badge.textContent=loaded?fmt(d.badgeIndexed,{n:all.length}):"● "+d.loading;
  if(!loaded)count.textContent=d.loading;
  trending.innerHTML="<span>"+esc(d.trending)+"</span>"+d.trend.map((item,i)=>'<button data-trend="'+i+'">'+esc(item.label)+"</button>").join("");
  trending.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
    const item=t().trend[Number(b.dataset.trend)];
    if(item.theme){sel.value="theme:"+item.theme;q.value="";clearNl();render();grid.scrollIntoView({behavior:"smooth"});}
    else{q.value=item.q||"";sel.value="";doSearch();}
  }));
  document.querySelectorAll("#langswitch button").forEach(b=>{
    b.classList.toggle("active",b.dataset.lang===lang);
    b.setAttribute("aria-pressed",b.dataset.lang===lang?"true":"false");
  });
  buildSelect();
  renderChips();
  if(loaded)render();
  if(modal.style.display==="flex"&&modal.dataset.openId)openObj(Number(modal.dataset.openId));
}
function buildSelect(){
  const d=t();const prev=sel.value;
  sel.innerHTML='<option value="">'+esc(d.allFilter)+"</option>"
    +'<optgroup label="'+esc(d.statCategories)+'">'+cats.map(c=>'<option value="cat:'+esc(c)+'">'+esc(catLabel(c))+"</option>").join("")+"</optgroup>"
    +'<optgroup label="'+esc(d.statThemes)+'">'+themesList.map(x=>'<option value="theme:'+esc(x.theme)+'">'+esc(themeLabel(x.theme))+" ("+x.count+")</option>").join("")+"</optgroup>";
  sel.value=prev;
}
async function load(){
  const [o,th]=await Promise.all([fetch(API+"/api/objects").then(r=>r.json()),fetch(API+"/api/themes").then(r=>r.json()).catch(()=>({themes:[]}))]);
  all=o.objects||[];
  cats=[...new Set(all.map(x=>x.category))];
  themesList=th.themes||[];
  loaded=true;
  sObj.textContent=all.length;
  sCat.textContent=cats.length;
  sTheme.textContent=themesList.length;
  sGlb.textContent=all.filter(isGlb).length;
  applyLang();
  const oid=new URLSearchParams(location.search).get("object");
  if(oid&&all.some(x=>x.id===Number(oid)))openObj(Number(oid));
  if(location.pathname==="/submit")openSubmit();
  try{const pend=JSON.parse(sessionStorage.getItem("hk3d-pending-download")||"null");
    if(pend&&authUser()){sessionStorage.removeItem("hk3d-pending-download");
      if(all.some(x=>x.id===pend.id)){openObj(pend.id);downloadAsset(pend.id,pend.format||"glb");}}}catch(e){}
}
function renderChips(){
  const d=t();const box=document.getElementById("nlChips");if(!box)return;
  if(!nlInterpreted){box.className="nlchips";box.innerHTML="";return;}
  const it=nlInterpreted;const chips=[];
  chips.push('<span>'+esc(d.understood)+'</span>');
  chips.push('<span class="nlchip">'+esc(it.source==="clef+keywords"?d.aiSearch:d.keywordSearch)+'</span>');
  const seenChip=new Set();const pushChip=(slug,label)=>{const cs=canonSlug(String(slug||""));const lk=String(label||"").trim().toLowerCase();if(!label||seenChip.has(cs)||seenChip.has(lk))return;seenChip.add(cs);seenChip.add(lk);chips.push('<span class="nlchip">'+esc(label)+'</span>');};
  (it.concepts||[]).forEach(c=>pushChip(c,(d.concepts&&d.concepts[c])||c));
  (it.themes||[]).forEach(th=>pushChip(th,themeLabel(th)));
  if(it.category)pushChip(it.category,catLabel(it.category));
  (it.keywords||[]).slice(0,6).forEach(k=>chips.push('<span class="nlchip kw">'+esc(k)+'</span>'));
  chips.push('<button type="button" class="nlclear" id="nlClear">'+esc(d.clearSearch)+'</button>');
  box.className="nlchips show";box.innerHTML=chips.join("");
  const clr=document.getElementById("nlClear");
  if(clr)clr.addEventListener("click",()=>{q.value="";sel.value="";clearNl();render();});
}
function clearNl(){nlResults=null;nlInterpreted=null;nlQuery="";renderChips();}
async function doSearch(){
  const d=t();const query=q.value.trim();
  if(!query){clearNl();render();return;}
  const seq=++nlSeq;
  searchBtn.disabled=true;searchBtn.textContent=d.searching;
  try{
    const r=await fetch(API+"/api/search?q="+encodeURIComponent(query));
    if(!r.ok)throw new Error("search "+r.status);
    const data=await r.json();
    if(seq!==nlSeq)return;
    nlQuery=query;nlInterpreted=data.interpreted||null;
    const byId=new Map(all.map(x=>[x.id,x]));
    nlResults=(data.objects||[]).map(o=>byId.get(o.id)||o);
    renderChips();render();grid.scrollIntoView({behavior:"smooth"});
  }catch(e){
    if(seq!==nlSeq)return;
    clearNl();render();grid.scrollIntoView({behavior:"smooth"});
  }finally{
    if(seq===nlSeq){searchBtn.disabled=false;searchBtn.textContent=t().search;}
  }
}
function render(){
  if(location.pathname==="/admin"){grid.innerHTML="";count.textContent="";return;}
  const d=t();
  const qv=q.value.trim().toLowerCase();
  const sv=sel.value;
  const base=nlResults||all;
  const list=base.filter(x=>{
    if(sv.startsWith("cat:")&&x.category!==sv.slice(4))return false;
    if(sv.startsWith("theme:")&&!String(x.themes||"").split(",").includes(sv.slice(6)))return false;
    if(nlResults)return true;
    return !qv||(x.name+" "+x.title_zh+" "+(legacyTitle(x)||"")+" "+x.tags+" "+x.themes).toLowerCase().includes(qv);
  });
  count.textContent=fmt(d.count,{total:nlResults?nlResults.length:all.length,shown:list.length});
  grid.innerHTML=list.map(x=>'<article class="card" onclick="openObj('+x.id+')"><div class="thumb">'+(x.thumbnail_url?'<img src="'+esc(x.thumbnail_url)+'" alt="'+esc(objName(x))+' 3D model" loading="lazy" decoding="async">':(ICON[x.category]||"🧊"))+'</div><h3><a href="/?object='+x.id+'" onclick="event.preventDefault();event.stopPropagation();openObj('+x.id+')" style="color:inherit;text-decoration:none">'+esc(objName(x))+'</a></h3>'+(isGlb(x)?'<span class="tag real">'+esc(d.real3d)+'</span>':"")+objectTagLabels(x).map(label=>'<span class="tag">'+esc(label)+"</span>").join("")+'<div class="code-actions">'+codeButton(x,d)+'</div></article>').join("")||"<p>"+esc(d.noResults)+"</p>";
}
function syncModalLock(){const anyOpen=[modal,submitModal,authModal,shareModal].some(m=>m&&m.style.display==="flex");document.body.classList.toggle("modal-open",anyOpen);}

async function applySignText(){
  const en=document.getElementById("signEn").value, zh=document.getElementById("signZh").value;
  const left=document.getElementById("signLeft").value, right=document.getElementById("signRight").value;
  const c=document.createElement("canvas"); c.width=2048; c.height=512;
  const d=c.getContext("2d"); d.fillStyle="#f8f8f6"; d.fillRect(0,0,2048,512);
  d.strokeStyle="#121214"; d.lineWidth=16; d.lineJoin="round"; d.beginPath();
  const poly=[[26,256],[210,26],[1838,26],[2022,256],[1838,486],[210,486]];
  poly.forEach((pt,i)=>i?d.lineTo(pt[0],pt[1]):d.moveTo(pt[0],pt[1])); d.closePath(); d.stroke();
  d.fillStyle="#0f0f12"; d.textAlign="center"; d.textBaseline="middle";
  function fit(text,weight,family,maxW,start){let s=start;while(s>20){d.font=weight+" "+s+"px "+family;if(d.measureText(text).width<=maxW)break;s-=8;}}
  fit(en,"400","Arial, sans-serif",1250,150); d.fillText(en,1024,138);
  fit(zh,"700","'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif",760,168); d.fillText(zh,1024,348);
  if(left){fit(left,"400","Arial, sans-serif",380,96); d.fillText(left,330,372);}
  if(right){fit(right,"400","Arial, sans-serif",380,96); d.fillText(right,1718,372);}
  const mv=box.querySelector("model-viewer"); if(!mv)return;
  if(!mv.model) await new Promise(r=>mv.addEventListener("load",r,{once:true}));
  const tex=await mv.createTexture(c.toDataURL("image/png"));
  mv.model.materials.filter(m=>m.name==="sign-face").forEach(m=>m.pbrMetallicRoughness.baseColorTexture.setTexture(tex));
}
function signCustomizer(x,d){
  if(!String(x.tags||"").split(",").includes("street-sign"))return "";
  return '<div class="form"><h3>'+esc(d.signTitle)+'</h3>'
  +'<label>'+esc(d.signEn)+'</label><input type="text" id="signEn" value="Hollywood Road" maxlength="60">'
  +'<label>'+esc(d.signZh)+'</label><input type="text" id="signZh" value="荷李活道" maxlength="20">'
  +'<label>'+esc(d.signLeft)+'</label><input type="text" id="signLeft" value="204-196" maxlength="20">'
  +'<label>'+esc(d.signRight)+'</label><input type="text" id="signRight" value="194-138" maxlength="20">'
  +'<p><button type="button" class="dlbtn" onclick="applySignText()">'+esc(d.signApply)+'</button></p>'
  +'<p class="hint">'+esc(d.signNote)+'</p></div>';
}

const LOGO_SVG='<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,4 58,19 32,34 6,19" fill="#38bdf8"/><polygon points="6,19 32,34 32,60 6,45" fill="#2563eb"/><polygon points="58,19 32,34 32,60 58,45" fill="#dc2626"/></svg>';
const SHARE_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
const BRAND_ICONS={
 fb:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8z"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.8 3h3l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21h-3l7.2-8.2L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.1h1.7L7.4 4.8H5.6l11.1 14.3z"/></svg>',
 wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/></svg>',
 tg:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.9 4.6 18.8 19c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.4-4.7 8.5-7.7c.4-.3-.1-.5-.6-.2L7.1 12.9 2.6 11.5c-1-.3-1-1 .2-1.4l17.6-6.8c.8-.3 1.5.2 1.5 1.3z"/></svg>',
 ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
 copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
 native:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>'};
function shareUrlFor(id){return location.origin+"/?"+(id?"object="+id+"&":"")+"lang="+lang;}
function shareBarHTML(id,title){
  const d=t();const url=shareUrlFor(id);const text=title+" — "+d.tagline;
  const eu=encodeURIComponent(url),et=encodeURIComponent(text);
  const link=(cls,href,label)=>'<a class="shareicon '+cls+'" href="'+href+'" target="_blank" rel="noopener" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+BRAND_ICONS[cls]+'</a>';
  return '<div class="sharebar"><h3>'+esc(id?d.shareAsset:d.shareSite)+'</h3><div class="sharerow">'
  +link("fb","https://www.facebook.com/sharer/sharer.php?u="+eu,"Facebook")
  +link("x","https://twitter.com/intent/tweet?text="+et+"&url="+eu,"X")
  +link("wa","https://wa.me/?text="+encodeURIComponent(text+" "+url),"WhatsApp")
  +link("tg","https://t.me/share/url?url="+eu+"&text="+et,"Telegram")
  +'<button type="button" class="shareicon ig" data-share="ig" aria-label="Instagram" title="Instagram">'+BRAND_ICONS.ig+'</button>'
  +'<button type="button" class="shareicon copy" data-share="copy" aria-label="'+esc(d.copyLink)+'" title="'+esc(d.copyLink)+'">'+BRAND_ICONS.copy+'</button>'
  +(navigator.share?'<button type="button" class="shareicon native" data-share="native" aria-label="'+esc(d.moreShare)+'" title="'+esc(d.moreShare)+'">'+BRAND_ICONS.native+'</button>':"")
  +'</div><p class="sharemsg" aria-live="polite"></p></div>';
}
async function copyText(text,root=document.body){
  try{await navigator.clipboard.writeText(text);return true;}
  catch(e){}
  const active=document.activeElement,ta=document.createElement("textarea");
  ta.value=text;ta.readOnly=true;ta.style.position="fixed";ta.style.opacity="0";
  root.appendChild(ta);
  try{ta.select();return document.execCommand("copy");}
  catch(e){return false;}
  finally{ta.remove();active?.focus({preventScroll:true});}
}
async function copyShareLink(url,msg,okText){
  const d=t();
  msg.textContent=await copyText(url)?(okText||d.copied):d.copyFail;
}
function codeButton(x,d){
  return '<button type="button" class="code-button" aria-haspopup="dialog" onclick="event.stopPropagation();openCode('+x.id+')">'+esc(d.showCode)+'</button>';
}
function modelSnippets(x,d){
  let url;
  try{if(isGlb(x))url=new URL(x.model_url,location.origin);}catch(e){}
  const tabs=[];
  if(url&&(url.protocol==="https:"||url.protocol==="http:")){
    const jsUrl=JSON.stringify(url.href),nl=String.fromCharCode(10),endScript="<"+"/script>";
    tabs.push(
      ["HTML <model-viewer>",[
        "<!doctype html>",
        '<script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js">'+endScript,
        '<model-viewer',
        '  src="'+esc(url.href)+'"',
        '  alt="'+esc(objName(x))+'"',
        '  style="width: 100%; height: 400px"',
        '  camera-controls auto-rotate autoplay></model-viewer>',
      ].join(nl)],
      ["Three.js GLTFLoader",[
        "<!doctype html>",
        '<div id="model" style="width: 100%; height: 400px"></div>',
        '<script type="importmap">',
        '{ "imports": {',
        '  "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",',
        '  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"',
        '} }',
        endScript,
        '<script type="module">',
        '  import * as THREE from "three";',
        '  import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";',
        '  import { OrbitControls } from "three/addons/controls/OrbitControls.js";',
        '',
        '  const host = document.querySelector("#model");',
        '  const scene = new THREE.Scene();',
        '  scene.add(new THREE.HemisphereLight(0xffffff, 0x888888, 2));',
        '  const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 1000);',
        '  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });',
        '  host.append(renderer.domElement);',
        '  const controls = new OrbitControls(camera, renderer.domElement);',
        '  const resize = () => {',
        '    camera.aspect = host.clientWidth / host.clientHeight;',
        '    camera.updateProjectionMatrix();',
        '    renderer.setSize(host.clientWidth, host.clientHeight, false);',
        '  };',
        '  resize();',
        '  new ResizeObserver(resize).observe(host);',
        '  const { scene: model, animations } = await new GLTFLoader().loadAsync('+jsUrl+');',
        '  scene.add(model);',
        '  const mixer = animations.length ? new THREE.AnimationMixer(model) : null;',
        '  if (mixer) mixer.clipAction(animations[0]).play();',
        '  const bounds = new THREE.Box3().setFromObject(model);',
        '  const sphere = bounds.getBoundingSphere(new THREE.Sphere());',
        '  const fov = THREE.MathUtils.degToRad(camera.fov) / 2;',
        '  const distance = (sphere.radius || 1) * 1.15 / Math.sin(Math.min(fov, Math.atan(Math.tan(fov) * camera.aspect)));',
        '  controls.target.copy(sphere.center);',
        '  camera.position.copy(sphere.center).add(new THREE.Vector3(1, 0.6, 1).normalize().multiplyScalar(distance));',
        '  camera.near = distance / 100;',
        '  camera.far = distance * 100;',
        '  camera.updateProjectionMatrix();',
        '  controls.update();',
        '  const clock = new THREE.Clock();',
        '  renderer.setAnimationLoop(() => {',
        '    if (mixer) mixer.update(clock.getDelta());',
        '    renderer.render(scene, camera);',
        '  });',
        endScript,
      ].join(nl)],
      ["React Three Fiber",[
        '// npm install three @react-three/fiber @react-three/drei',
        'import { Suspense, useEffect } from "react";',
        'import { Canvas } from "@react-three/fiber";',
        'import { Bounds, OrbitControls, useAnimations, useGLTF } from "@react-three/drei";',
        '',
        'function Model() {',
        '  const { scene, animations } = useGLTF('+jsUrl+');',
        '  const { actions, names } = useAnimations(animations, scene);',
        '  useEffect(() => {',
        '    const action = actions[names[0]];',
        '    if (!action) return;',
        '    action.reset().play();',
        '    return () => { action.stop(); };',
        '  }, [actions, names]);',
        '  return <primitive object={scene} />;',
        '}',
        '',
        'export default function ModelViewer() {',
        '  return (',
        '    <Canvas style={{ width: "100%", height: 400 }} camera={{ position: [3, 2, 3] }}>',
        '      <hemisphereLight args={[0xffffff, 0x888888, 2]} />',
        '      <OrbitControls makeDefault />',
        '      <Suspense fallback={null}>',
        '        <Bounds fit clip observe margin={1.2}><Model /></Bounds>',
        '      </Suspense>',
        '    </Canvas>',
        '  );',
        '}',
      ].join(nl)],
      [d.directGlb,url.href]);
  }
  try{
    const spec=typeof x.source_spec==="string"?JSON.parse(x.source_spec):x.source_spec;
    if(spec&&typeof spec==="object"&&!Array.isArray(spec))tabs.push([d.parametricJson,JSON.stringify(spec,null,2)]);
  }catch(e){}
  return tabs;
}
function openCode(id){
  const x=all.find(o=>o.id===id);
  if(!x)return;
  const d=t(),dialog=document.getElementById("codeDialog"),snippets=modelSnippets(x,d);
  dialog.innerHTML='<div class="code-header"><h2 id="codeTitle">'+esc(d.showCode)+'</h2><form method="dialog"><button class="code-button">'+esc(d.close)+'</button></form></div>'
    +'<p class="code-object">'+esc(objName(x))+'</p>'
    +(snippets.length?'<div class="code-tabs" role="tablist" aria-label="'+esc(d.showCode)+'">'+snippets.map(([label],i)=>
      '<button type="button" class="code-tab" role="tab" id="codeTab'+i+'" aria-controls="codePane">'+esc(label)+'</button>').join("")
      +'</div><div class="code-pane" id="codePane" role="tabpanel"><div class="code-toolbar"><p class="code-status" role="status"></p><button type="button" class="code-button" id="copyCode">'+esc(d.copyCode)+'</button></div><pre tabindex="0"><code></code></pre></div>'
      :'<p>'+esc(d.codeUnavailable)+'</p>');
  const tabs=[...dialog.querySelectorAll('[role="tab"]')];
  if(tabs.length){
    const pane=dialog.querySelector("#codePane"),code=pane.querySelector("code"),status=pane.querySelector("[role=status]");
    let active=0,revision=0;
    const select=i=>{
      active=i;revision++;
      tabs.forEach((tab,index)=>{tab.setAttribute("aria-selected",String(index===i));tab.tabIndex=index===i?0:-1;});
      pane.setAttribute("aria-labelledby",tabs[i].id);
      code.textContent=snippets[i][1];status.textContent="";
      code.parentElement.scrollTo(0,0);
    };
    tabs.forEach((tab,i)=>{
      tab.addEventListener("click",()=>select(i));
      tab.addEventListener("keydown",e=>{
        const targets={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1};
        if(!Object.hasOwn(targets,e.key))return;
        e.preventDefault();select(targets[e.key]);tabs[targets[e.key]].focus();
      });
    });
    pane.querySelector("#copyCode").addEventListener("click",async()=>{
      const current=revision,ok=await copyText(snippets[active][1],dialog);
      if(current===revision)status.textContent=ok?d.codeCopied:d.codeCopyFail;
    });
    select(0);
  }
  dialog.showModal();
}
function bindShareBar(root,id,title){
  const bar=root.querySelector(".sharebar");if(!bar)return;
  const d=t();const url=shareUrlFor(id);const text=title+" — "+d.tagline;
  const msg=bar.querySelector(".sharemsg");
  bar.querySelectorAll("[data-share]").forEach(btn=>btn.addEventListener("click",async()=>{
    const kind=btn.dataset.share;
    if(kind==="copy")copyShareLink(url,msg);
    else if(kind==="ig")copyShareLink(url,msg,d.igCopied);
    else if(kind==="native"){try{await navigator.share({title:title,text:text,url:url});}catch(e){}}
  }));
}
function openShareSite(){
  const d=t();
  shareBox.innerHTML=shareBarHTML(null,d.siteName)+'<button class="closebtn" onclick="closeShareSite()">'+esc(d.close)+'</button>';
  shareModal.style.display="flex";syncModalLock();
  bindShareBar(shareBox,null,d.siteName);
}
function closeShareSite(){shareModal.style.display="none";syncModalLock();}

function commentsHTML(x,d){
  const u=authUser();
  const form=u?'<div class="comment"><textarea id="commentBody" rows="3" maxlength="1000" placeholder="'+esc(d.commentPlaceholder)+'"></textarea><p><button type="button" class="closebtn" id="commentPostBtn">'+esc(d.commentPost)+'</button></p><p class="hint" id="commentMsg"></p></div>'
    :'<p><button type="button" class="closebtn" id="commentLoginBtn">'+esc(d.commentLogin)+'</button></p>';
  return '<div class="comments" id="commentsSection"><h3>'+esc(d.comments)+' <span class="en" id="commentCount"></span></h3><div id="commentList"><p class="cempty">'+esc(d.loading)+'</p></div>'+form+'</div>';
}
function isAdminUser(){const u=authUser();return !!(u&&u.email&&ADMIN_EMAILS.includes(String(u.email).toLowerCase()));}
async function loadComments(id,offset=0){
  const d=t();const list=document.getElementById("commentList");if(!list)return;
  try{
    const r=await fetch(API+"/api/v1/objects/"+id+"/comments?limit=20&order=newest&offset="+offset);
    if(!r.ok)throw new Error("HTTP "+r.status);
    const data=await r.json();
    if(document.getElementById("commentList")!==list)return;
    const cnt=document.getElementById("commentCount");
    if(cnt)cnt.textContent="· "+fmt(d.commentCount,{n:data.pagination.total});
    const admin=isAdminUser();
    list.innerHTML=data.comments.length?data.comments.map(c=>'<div class="comment"><div class="cmeta"><b>'+esc(c.author_name)+'</b> · '+esc(String(c.created_at||"").slice(0,16))+(admin?'<button type="button" class="cdel" data-del-comment="'+c.id+'">'+esc(d.commentDelete)+'</button>':"")+'</div><div class="cbody">'+esc(c.body)+'</div></div>').join(""):'<p class="cempty">'+esc(d.commentEmpty)+'</p>';
    const labels={en:["Previous","Next"],"zh-Hant":["上一頁","下一頁"],"zh-Hans":["上一页","下一页"]}[lang];
    for(const [i,target] of [data.pagination.prev_offset,data.pagination.next_offset].entries()){
      if(target===null)continue;
      const button=document.createElement("button");
      button.type="button";button.className="closebtn";button.textContent=labels[i];
      button.addEventListener("click",()=>loadComments(id,target));
      list.append(button);
    }
    list.querySelectorAll("[data-del-comment]").forEach(btn=>btn.addEventListener("click",async()=>{
      const tok=authGet("hk3d-access")||adminToken();
      const rr=await fetch(API+"/api/v1/objects/"+id+"/comments/"+btn.dataset.delComment,{method:"DELETE",headers:{Authorization:"Bearer "+tok}});
      if(rr.ok)loadComments(id);else alert(d.commentFail+"HTTP "+rr.status);
    }));
  }catch(e){list.innerHTML='<p class="cempty">'+esc(d.loadFail+e.message)+'</p>';}
}
function bindComments(id){
  const d=t();
  const loginBtn=document.getElementById("commentLoginBtn");
  if(loginBtn)loginBtn.addEventListener("click",()=>openAuthModal({comment:true}));
  const postBtn=document.getElementById("commentPostBtn");
  if(postBtn)postBtn.addEventListener("click",async()=>{
    const ta=document.getElementById("commentBody");const msg=document.getElementById("commentMsg");
    const body=ta.value.trim();if(!body)return;
    const tok=authGet("hk3d-admin-kind")==="authgear"?(authGet("hk3d-access")||adminToken()):"";
    if(!tok){openAuthModal({comment:true});return;}
    postBtn.disabled=true;if(msg)msg.textContent=d.commentPosting;
    try{
      const r=await fetch(API+"/api/v1/objects/"+id+"/comments",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+tok},body:JSON.stringify({body:body})});
      if(r.status===401){openAuthModal({comment:true});return;}
      if(r.status===403){if(msg)msg.textContent=d.waitlistNote;return;}
      if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.error||("HTTP "+r.status));}
      ta.value="";if(msg)msg.textContent="";await loadComments(id);
    }catch(e){if(msg)msg.textContent=d.commentFail+e.message;}
    finally{postBtn.disabled=false;}
  });
  loadComments(id);
}
function openObj(id){
  const x=all.find(o=>o.id===id); if(!x)return;
  const d=t();
  modal.dataset.openId=id;
  try{const u=new URL(location.href);u.searchParams.set("object",id);u.searchParams.set("lang",lang);history.replaceState(null,"",u);}catch(e){}
  const hasGlb=isGlb(x);
  const viewer=hasGlb?'<div class="viewer"><model-viewer src="'+esc(x.model_url)+'" poster="'+esc(x.thumbnail_url||"")+'" loading="eager" reveal="auto" camera-controls autoplay auto-rotate auto-rotate-delay="0" rotation-per-second="24deg" interaction-prompt="none" camera-orbit="35deg 62deg auto" min-camera-orbit="auto 5deg auto" max-camera-orbit="auto 175deg auto" exposure="1.8" environment-image="neutral" shadow-intensity="0.6" shadow-softness="0.8" tone-mapping="neutral" alt="'+esc(objName(x))+'"></model-viewer><button type="button" class="fsbtn" id="fsBtn" aria-label="'+esc(d.fullscreen)+'">'+esc(d.fullscreen)+'</button></div>':'<div class="viewer"><div class="spin">'+(ICON[x.category]||"🧊")+'</div><div>'+esc(d.noModel)+'</div></div>';
  const download=canDownload(x)?'<button type="button" class="dlbtn" data-download="glb">'+esc(d.downloadGlb)+'</button>'+(legacyNames[x.id]===x.name&&x.id===33?'<button type="button" class="dlbtn" data-download="usdz">'+esc(d.downloadUsdz)+'</button>':""):"";
  const tagText=String(x.tags||"").split(",").filter(Boolean).map(tag=>d.tagLabels[tag]||tag).join(lang==="en"?", ":"、");
  box.innerHTML=viewer+'<div class="code-actions">'+codeButton(x,d)+download+'</div>'+(hasGlb?'<p class="hint" id="dlMsg"></p>':"")+signCustomizer(x,d)+'<h2>'+esc(objName(x))+'</h2><p class="en">'+esc(catLabel(x.category))+'</p><p>'+esc(objDesc(x))+'</p><p class="en">'+esc(d.author)+(lang==="en"?": ":"：")+esc(d.authors[x.author]||x.author||"-")+"<br>"+esc(d.licence)+(lang==="en"?": ":"：")+esc(d.licences[x.licence]||x.licence||"-")+"<br>"+esc(d.tags)+(lang==="en"?": ":"：")+esc(tagText||"-")+'</p>'+shareBarHTML(x.id,objName(x))+commentsHTML(x,d)+'<button class="closebtn" onclick="closeObj()">'+esc(d.close)+'</button>';
  modal.style.display="flex";
  syncModalLock();
  bindShareBar(box,x.id,objName(x));
  box.querySelectorAll("[data-download]").forEach(button=>button.addEventListener("click",()=>downloadAsset(x.id,button.dataset.download)));
  bindComments(x.id);
  const mvEl=box.querySelector("model-viewer");
  const fsBtn=document.getElementById("fsBtn");
  if(fsBtn){const vEl=fsBtn.closest(".viewer");const upd=()=>{const on=document.fullscreenElement===vEl||vEl.classList.contains("viewer-full");fsBtn.textContent=on?d.exitFullscreen:d.fullscreen;fsBtn.setAttribute("aria-label",fsBtn.textContent);};fsBtn.addEventListener("click",async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();}else if(vEl.classList.contains("viewer-full")){vEl.classList.remove("viewer-full");}else if(vEl.requestFullscreen){await vEl.requestFullscreen();}else{vEl.classList.add("viewer-full");}}catch(e){vEl.classList.toggle("viewer-full");}upd();});document.addEventListener("fullscreenchange",upd);}
  if(mvEl){mvEl.addEventListener("error",()=>{const h=document.getElementById("dlMsg");if(h)h.textContent="3D model failed to load — check connection and reopen. / 3D 模型載入失敗，請檢查網絡再開。";});}
}
q.addEventListener("input",()=>{if(nlResults&&q.value.trim()!==nlQuery)clearNl();render();});
sel.addEventListener("input",render);
searchShortcut.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"});setTimeout(()=>q.focus({preventScroll:true}),350)});
searchBtn.addEventListener("click",doSearch);
q.addEventListener("keydown",e=>{if(e.key==="Enter")searchBtn.click()});
document.querySelectorAll("#langswitch button").forEach(b=>b.addEventListener("click",()=>{
  lang=b.dataset.lang;
  try{localStorage.setItem("hk3d-lang",lang);const u=new URL(location.href);u.searchParams.set("lang",lang);history.replaceState(null,"",u);}catch(e){}
  applyLang();
}));
function closeObj(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});const vf=box.querySelector(".viewer-full");if(vf)vf.classList.remove("viewer-full");modal.style.display="none";syncModalLock();modal.dataset.openId="";try{const u=new URL(location.href);u.searchParams.delete("object");history.replaceState(null,"",u);}catch(e){}}
modal.addEventListener("click",e=>{if(e.target===modal)closeObj()});

const LICENCES=["CC0","CC BY 4.0","CC BY-SA 4.0","CC BY-NC 4.0","own scan, check before commercial use","other, check before commercial use"];
function openSubmit(){
  const d=t();
  submitBox.innerHTML='<h2>'+esc(d.submitTitle)+'</h2><p class="en">'+esc(d.submitNote)+'</p>'
  +'<form class="form" id="submitForm">'
  +'<label for="submit-name">'+esc(d.fName)+' *</label><input type="text" id="submit-name" name="name" required maxlength="200">'
  +'<label for="submit-title-zh">'+esc(d.fTitleZh)+' *</label><input type="text" id="submit-title-zh" name="title_zh" required maxlength="200">'
  +'<label>'+esc(d.fCategory)+'</label><select name="category">'+cats.map(c=>'<option value="'+esc(c)+'">'+esc(catLabel(c))+'</option>').join("")+'</select>'
  +'<label>'+esc(d.fThemes)+'</label><div class="checks">'+themesList.map(x=>'<label><input type="checkbox" name="theme" value="'+esc(x.theme)+'">'+esc(themeLabel(x.theme))+'</label>').join("")+'</div>'
  +'<label>'+esc(d.fDesc)+'</label><textarea name="description" rows="3" maxlength="2000"></textarea>'
  +'<label>'+esc(d.fTags)+'</label><input type="text" name="tags" maxlength="500">'
  +'<label for="submit-author">'+esc(d.fAuthor)+' *</label><input type="text" id="submit-author" name="author" required maxlength="200">'
  +'<label>'+esc(d.fLicence)+'</label><select name="licence">'+LICENCES.map(l=>'<option>'+esc(l)+'</option>').join("")+'</select>'
  +'<label>'+esc(d.fModel)+' *</label><input type="file" name="model" accept=".glb,model/gltf-binary" required>'
  +'<label>'+esc(d.fPreview)+'</label><input type="file" name="preview" accept="image/jpeg,image/png,image/webp">'
  +'<input type="text" name="website" class="hp" tabindex="-1" autocomplete="off">'
  +'<p id="submitMsg" class="hint"></p>'
  +'<button class="closebtn" type="submit" id="submitSend">'+esc(d.submitSend)+'</button> '
  +'<button class="search-shortcut" type="button" onclick="closeSubmit()">'+esc(d.close)+'</button></form>';
  submitModal.style.display="flex";syncModalLock();
  document.getElementById("submitForm").addEventListener("submit",async e=>{
    e.preventDefault();
    const fd=new FormData(e.target);
    fd.set("themes",[...e.target.querySelectorAll('input[name=theme]:checked')].map(x=>x.value).join(","));
    fd.delete("theme");
    const msg=document.getElementById("submitMsg"),btn=document.getElementById("submitSend");
    btn.disabled=true;msg.textContent=t().submitting;
    try{
      const r=await fetch(API+"/api/submissions",{method:"POST",body:fd});
      const data=await r.json().catch(()=>({}));
      if(!r.ok)throw new Error(data.error||r.status);
      msg.textContent=t().submitOk;e.target.reset();
    }catch(err){msg.textContent=t().submitFail+err.message;}
    btn.disabled=false;
  });
}
function closeSubmit(){submitModal.style.display="none";syncModalLock();}
submitOpen.addEventListener("click",openSubmit);
shareOpen.addEventListener("click",openShareSite);
shareModal.addEventListener("click",e=>{if(e.target===shareModal)closeShareSite()});
submitModal.addEventListener("click",e=>{if(e.target===submitModal)closeSubmit()});

// Admin photo review (/admin) — admin token only, 15-min session
const ADMIN_TTL=15*60*1000;let adminTimer=null;
const AUTH_KEYS=["hk3d-admin","hk3d-admin-exp","hk3d-admin-kind","hk3d-access","hk3d-user","hk3d-member-status"];
function authGet(k){try{return localStorage.getItem(k)||sessionStorage.getItem(k)||"";}catch(e){return sessionStorage.getItem(k)||"";}}
function authSet(k,v){try{localStorage.setItem(k,v);}catch(e){sessionStorage.setItem(k,v);}}
function authClear(){AUTH_KEYS.forEach(k=>{try{localStorage.removeItem(k);}catch(e){}sessionStorage.removeItem(k);});}
function jwtExpMs(tok){try{let b=String(tok||"").split(".")[1];if(!b)return 0;b=b.replaceAll("-","+").replaceAll("_","/");while(b.length%4)b+="=";const p=JSON.parse(atob(b));return p&&p.exp?p.exp*1000:0;}catch(e){return 0;}}
function adminToken(){
 // Reuse the home-page Authgear login (localStorage) on /admin. The stored
 // expiry may come from a short-lived id_token while the access token is
 // still valid, so derive expiry from whichever token lives longest and
 // only clear the session when every stored token has actually expired.
 const tok=authGet("hk3d-admin")||"";
 if(!tok)return "";
 let exp=Number(authGet("hk3d-admin-exp")||0);
 if(authGet("hk3d-admin-kind")==="authgear"){
   exp=Math.max(exp,jwtExpMs(tok),jwtExpMs(authGet("hk3d-access")));
   if(exp)authSet("hk3d-admin-exp",String(exp));
 }
 if(!exp||Date.now()>exp){authClear();return "";}
 return tok;}
function adminBearer(){
 // API admin checks need the access token (userinfo email lookup); the
 // id_token alone 401s and used to surface as "session expired".
 if(authGet("hk3d-admin-kind")==="authgear")return authGet("hk3d-access")||adminToken();
 return adminToken();}
function adminTouch(){if(adminToken()&&authGet("hk3d-admin-kind")!=="authgear")authSet("hk3d-admin-exp",String(Date.now()+ADMIN_TTL));}
function adminLogout(msg){authClear();
 if(adminTimer)clearInterval(adminTimer);if(typeof renderAuthArea==="function")renderAuthArea();renderAdmin(msg||"已登出 / Logged out");}
async function adminFetch(path,opts={}){
  const token=adminBearer();
  const r=await fetch(API+path,{...opts,headers:{...(opts.headers||{}),Authorization:"Bearer "+token}});
  if(r.status===401&&token)adminLogout("登入已過期或 token 錯誤 / Session expired or wrong token");
  else adminTouch();
  return r;
}

// Authgear OIDC (authorization code + PKCE, public SPA client)
const AUTHGEAR_ISSUER="https://glimpse-oich6w.authgear.cloud";
const AUTHGEAR_CLIENT_ID="18324f953fd630b9";
const AUTHGEAR_REDIRECT=location.origin+"/admin"; // only /admin is authorized in Authgear portal; return path stored separately
const ADMIN_EMAILS=["taigu3103@gmail.com"];
function b64uBytes(buf){return btoa(String.fromCharCode(...new Uint8Array(buf))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");}
async function authgearLogin(page,retryState){
  if(!AUTHGEAR_ISSUER||!AUTHGEAR_CLIENT_ID)return alert("Sign-in is not configured.");
  const verifier=b64uBytes(crypto.getRandomValues(new Uint8Array(32)).buffer);
  const challenge=b64uBytes(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier)));
  const state=b64uBytes(crypto.getRandomValues(new Uint8Array(16)).buffer);
  // localStorage (not sessionStorage): survives tab switches during Authgear login.
  // Store the exact redirect_uri/issuer/client used so token exchange always matches authorize,
  // even if the page JS was cached from before an Authgear switch.
  const prevRet=sessionStorage.getItem("hk3d-auth-return");
  const ret=(location.pathname==="/admin"&&prevRet&&prevRet!=="/admin")?prevRet:(location.pathname+location.search);
  if(retryState){
    try{
      const key="hk3d-vibe-signin-draft";
      const draft=JSON.parse(sessionStorage.getItem(key));
      if(draft?.nonce===retryState&&draft.ret===ret){
        draft.nonce=state;
        sessionStorage.setItem(key,JSON.stringify(draft));
      }
    }catch(e){}
  }
  try{localStorage.setItem("hk3d-pkce",JSON.stringify({verifier,state,redirect_uri:AUTHGEAR_REDIRECT,issuer:AUTHGEAR_ISSUER,client_id:AUTHGEAR_CLIENT_ID,ret,ts:Date.now()}));}catch(e){}
  sessionStorage.setItem("hk3d-pkce-verifier",verifier);
  sessionStorage.setItem("hk3d-pkce-state",state);sessionStorage.setItem("hk3d-auth-return",ret);
  const q=new URLSearchParams({response_type:"code",client_id:AUTHGEAR_CLIENT_ID,redirect_uri:AUTHGEAR_REDIRECT,scope:"openid profile email",code_challenge:challenge,code_challenge_method:"S256",state});
  if(page==="signup"||page==="login")q.set("x_page",page);
  location.href=AUTHGEAR_ISSUER+"/oauth2/authorize?"+q.toString();
}
function jwtPayload(tok){try{let b=String(tok).split(".")[1].replaceAll("-","+").replaceAll("_","/");while(b.length%4)b+="=";return JSON.parse(decodeURIComponent(escape(atob(b))));}catch(e){return null;}}
async function fetchUserinfo(tok){
  if(!tok)return null;
  try{const r=await fetch(AUTHGEAR_ISSUER+"/oauth2/userinfo",{headers:{Authorization:"Bearer "+tok}});
    if(!r.ok)return null;return await r.json();}catch(e){return null;}
}
async function authgearHandleCallback(){
  const q=new URLSearchParams(location.search);
  const err=q.get("error");
  if(err){history.replaceState(null,"",location.pathname);
    const msg="Authgear 登入失敗 / Authgear login failed: "+(q.get("error_description")||err);
    if(location.pathname==="/admin")renderAdmin(msg);else alert(msg);
    return true;}
  const code=q.get("code"); if(!code) return false;
  // Authorization codes are single-use: never exchange the same code twice
  // (double callback / back-button / duplicate tab would fail invalid_grant).
  let used=[];try{used=JSON.parse(sessionStorage.getItem("hk3d-used-codes")||"[]");}catch(e){}
  history.replaceState(null,"",location.pathname);
  if(used.includes(code))return true;
  used.push(code);try{sessionStorage.setItem("hk3d-used-codes",JSON.stringify(used.slice(-5)));}catch(e){}
  let pkce=null;try{pkce=JSON.parse(localStorage.getItem("hk3d-pkce")||"null");}catch(e){}
  const verifier=(pkce&&pkce.verifier)||sessionStorage.getItem("hk3d-pkce-verifier")||"";
  const stateOk=q.get("state")&&q.get("state")===((pkce&&pkce.state)||sessionStorage.getItem("hk3d-pkce-state"));
  if(!verifier||!stateOk){const msg="Authgear 登入失敗：state/verifier 不符，請再試 / Authgear login failed, please retry";
    if(location.pathname==="/admin")renderAdmin(msg);else alert(msg);return true;}
  // Exchange against the exact issuer/client/redirect_uri used at authorize time.
  const issuer=(pkce&&pkce.issuer)||AUTHGEAR_ISSUER;
  const clientId=(pkce&&pkce.client_id)||AUTHGEAR_CLIENT_ID;
  const redirectUri=(pkce&&pkce.redirect_uri)||AUTHGEAR_REDIRECT;
  try{
    const r=await fetch(issuer+"/oauth2/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams({grant_type:"authorization_code",client_id:clientId,redirect_uri:redirectUri,code,code_verifier:verifier})});
    const data=await r.json().catch(()=>({}));
    sessionStorage.removeItem("hk3d-pkce-verifier");sessionStorage.removeItem("hk3d-pkce-state");
    try{localStorage.removeItem("hk3d-pkce");}catch(e){}
    const jwt=data.id_token||data.access_token;
    if(!r.ok||!jwt)throw new Error(data.error_description||data.error||("HTTP "+r.status));
    // Authgear id_token may carry no email claim; profile/email come from userinfo.
    const profile=await fetchUserinfo(data.access_token||jwt);
    let exp=Date.now()+ADMIN_TTL;
    const pl=jwtPayload(data.access_token||jwt);if(pl&&pl.exp)exp=pl.exp*1000;
    const plId=jwtPayload(jwt);if(plId&&plId.exp)exp=Math.max(exp,plId.exp*1000);
    authSet("hk3d-admin",jwt);
    authSet("hk3d-admin-exp",String(exp));
    authSet("hk3d-admin-kind","authgear");
    if(data.access_token)authSet("hk3d-access",data.access_token);
    if(profile)authSet("hk3d-user",JSON.stringify(profile));
    renderAuthArea();
    // Welcome email once (server dedupes; no-op until a sender is configured).
    // Fire before any return redirect, with keepalive so navigation cannot drop it.
    try{fetch(API+"/api/members/register",{method:"POST",keepalive:true,headers:{Authorization:"Bearer "+(data.access_token||jwt)}}).then(r=>r.json()).then(m=>{try{localStorage.setItem("hk3d-member-status",m.status||"pending");}catch(e){}}).catch(function(){});}catch(e){}
    try{fetch(API+"/api/welcome",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",Authorization:"Bearer "+(data.access_token||jwt)},body:JSON.stringify({lang})}).catch(function(){});}catch(e){}
    try{sessionStorage.removeItem("hk3d-auth-retry");}catch(e){}
    // Return path: sessionStorage is lost if Authgear signup/email verification
    // lands in a new tab; pkce.ret (localStorage) is the durable copy.
    const retRaw=sessionStorage.getItem("hk3d-auth-return")||(pkce&&pkce.ret)||"";
    sessionStorage.removeItem("hk3d-auth-return");
    const ret=(retRaw.charAt(0)==="/"&&retRaw.charAt(1)!=="/"&&retRaw.charCodeAt(1)!==92)?retRaw:"";
    if(ret&&ret!=="/admin"){
      if(["/vibe","/create"].includes(ret.split("?")[0])){
        try{sessionStorage.setItem("hk3d-vibe-signin-return",q.get("state"));}catch(e){}
      }
      location.href=ret;return true;
    }
    if(location.pathname==="/admin")renderAdmin("已用 Authgear 登入 / Signed in with Authgear");
  }catch(e){
    // Stale code (login started before an Authgear switch, or code already used):
    // restart login once automatically with a fresh code instead of dead-ending.
    if(/invalid|expired|grant/i.test(e.message)&&!sessionStorage.getItem("hk3d-auth-retry")){
      try{sessionStorage.setItem("hk3d-auth-retry","1");}catch(e2){}
      await authgearLogin(undefined,q.get("state"));return true;
    }
    if(location.pathname==="/admin")renderAdmin("Authgear 登入失敗 / Authgear login failed: "+e.message);else alert("Login failed: "+e.message);}
  return true;
}
async function refreshProfile(){
  // Self-heal sessions stored before userinfo was fetched: fill in email, then re-render header.
  if(authGet("hk3d-admin-kind")!=="authgear"||!adminToken())return;
  let profile=null;try{profile=JSON.parse(authGet("hk3d-user")||"null");}catch(e){}
  if(profile&&profile.email)return;
  const fetched=await fetchUserinfo(authGet("hk3d-access")||adminToken());
  if(fetched){authSet("hk3d-user",JSON.stringify(fetched));renderAuthArea();}
}
function authUser(){
  if(authGet("hk3d-admin-kind")!=="authgear")return null;
  const tok=adminToken(); if(!tok)return null;
  const payload=jwtPayload(tok)||{};
  let profile={};try{profile=JSON.parse(authGet("hk3d-user")||"{}")||{};}catch(e){}
  const merged=Object.assign({},payload,profile);
  return merged;
}

const CONSENT_VERSION="2026-12-19";
function openAuthModal({comment=false,download}={}){
  const d=t();
  if(download)try{sessionStorage.setItem("hk3d-pending-download",JSON.stringify(download));}catch(e){}
  let agreed=false;
  try{const c=JSON.parse(localStorage.getItem("hk3d-consent")||"null");agreed=!!(c&&c.version===CONSENT_VERSION);}catch(e){}
  authBox.innerHTML='<h2>'+esc(comment?d.commentLogin:d.loginRequired)+'</h2><p class="en">'+esc(comment?d.commentLoginNote:d.loginRequiredNote)+'</p>'
   +'<label class="agree"><input type="checkbox" id="agreeBox"'+(agreed?" checked":"")+'><span>'+esc(d.agreeA)
   +'<a href="/terms?lang='+lang+'" target="_blank" rel="noopener" style="color:#2563eb">'+esc(d.terms)+'</a>'+esc(d.agreeAnd)
   +'<a href="/privacy?lang='+lang+'" target="_blank" rel="noopener" style="color:#2563eb">'+esc(d.privacy)+'</a>'+esc(d.agreeB)+'</span></label>'
   +'<div class="authbtns"><button type="button" class="closebtn" id="signupBtn">'+esc(d.createAccount)+'</button>'
   +'<button type="button" class="search-shortcut" id="loginBtn2">'+esc(d.haveAccount)+'</button>'
   +'<button type="button" class="search-shortcut" id="authClose">'+esc(d.close)+'</button></div>';
  authModal.style.display="flex";syncModalLock();
  const boxEl=document.getElementById("agreeBox");
  const sync=()=>{document.getElementById("signupBtn").disabled=!boxEl.checked;
                  document.getElementById("loginBtn2").disabled=!boxEl.checked;};
  boxEl.addEventListener("change",sync);sync();
  const go=page=>{if(!boxEl.checked)return;
    try{localStorage.setItem("hk3d-consent",JSON.stringify({version:CONSENT_VERSION,terms:true,privacy:true,agreed_at:new Date().toISOString(),lang}));}catch(e){}
    authgearLogin(page);};
  document.getElementById("signupBtn").addEventListener("click",()=>go("signup"));
  document.getElementById("loginBtn2").addEventListener("click",()=>go("login"));
  document.getElementById("authClose").addEventListener("click",()=>{authModal.style.display="none";syncModalLock();});
}
authModal.addEventListener("click",e=>{if(e.target===authModal){authModal.style.display="none";syncModalLock();}});
async function downloadAsset(id,format){
  const d=t();const msg=document.getElementById("dlMsg");
  const tok=authGet("hk3d-admin-kind")==="authgear"?(authGet("hk3d-access")||adminToken()):"";
  if(!tok||!authUser()){openAuthModal({download:{id,format}});return;}
  if(msg)msg.textContent=d.downloading;
  try{
    const r=await fetch(API+"/api/objects/"+id+"/download?format="+encodeURIComponent(format),
      {headers:{Authorization:"Bearer "+tok}});
    if(r.status===401){openAuthModal({download:{id,format}});return;}
    if(r.status===403){if(msg)msg.textContent=d.waitlistNote;else alert(d.waitlistNote);return;}
    if(!r.ok){const e=await r.json().catch(()=>({}));throw new Error(e.error||("HTTP "+r.status));}
    const blob=await r.blob();
    const cd=r.headers.get("Content-Disposition")||"";
    const m=cd.match(/filename="([^"]+)"/);
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);a.download=m?m[1]:("hk-3d-asset-"+id+"."+format);
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    if(msg)msg.textContent="";
  }catch(e){if(msg)msg.textContent=d.downloadFail+e.message;else alert(d.downloadFail+e.message);}
}

let _memberCheckedFor="";
async function checkMemberStatus(){
  const tok=authGet("hk3d-admin-kind")==="authgear"?(authGet("hk3d-access")||adminToken()):"";
  if(!tok||_memberCheckedFor===tok)return;
  _memberCheckedFor=tok;
  try{const r=await fetch(API+"/api/members/me",{headers:{Authorization:"Bearer "+tok}});
    if(r.ok){const m=await r.json();try{localStorage.setItem("hk3d-member-status",m.status||"pending");}catch(e){}
      const el=document.getElementById("memberBadge");
      if(el){const d=t();el.textContent=m.status==="approved"?d.waitlistApproved:d.waitlistPending;el.title=m.status==="approved"?"":d.waitlistNote;}}
  }catch(e){}
}
function renderAuthArea(){
  const el=document.getElementById("authArea"); if(!el)return;
  const d=t(); const u=authUser();
  if(u){
    const label=u.email||u.name||u.preferred_username||(lang==="en"?"Signed in":(lang==="zh-Hans"?"已登录":"已登入"));
    const isAdminUser=!!u.email&&ADMIN_EMAILS.includes(String(u.email).toLowerCase());
    el.innerHTML='<span class="useremail" id="memberBadge" style="color:#b45309;font-weight:600"></span> <span class="useremail" title="'+esc(label)+'">'+esc(label)+'</span> '
      +(isAdminUser?'<a class="adminlink" href="/admin">'+esc(d.adminLink)+'</a> ':"")
      +'<button class="loginbtn" id="logoutBtn" type="button">'+esc(d.logout)+'</button>';
    document.getElementById("logoutBtn").addEventListener("click",()=>{
      authClear();
      renderAuthArea(); if(location.pathname==="/admin")renderAdmin();
    });
    checkMemberStatus();
  }else{
    el.innerHTML='<button class="loginbtn" id="loginBtn" type="button">'+esc(d.login)+'</button>';
    document.getElementById("loginBtn").addEventListener("click",()=>openAuthModal());
  }
}
let adminRedirecting=false,adminRenderSeq=0;
function redirectHomeFromAdmin(){
  if(adminRedirecting)return true;
  adminRedirecting=true;
  location.replace("/?lang="+encodeURIComponent(lang));
  return true;
}
async function adminAccessState(){
  const token=adminToken();
  if(!token)return{state:"unauthenticated",token:""};
  // Admin-token fallback is a credential in its own right; the API validates it.
  if(authGet("hk3d-admin-kind")!=="authgear")return{state:"admin",token};
  let u=authUser();
  if(!u||!u.email){
    const fetched=await fetchUserinfo(authGet("hk3d-access")||token);
    if(fetched){authSet("hk3d-user",JSON.stringify(fetched));u=Object.assign({},u||{},fetched);}
  }
  if(u&&u.email)return{state:ADMIN_EMAILS.includes(String(u.email).toLowerCase())?"admin":"non-admin",token,user:u};
  return{state:"unknown",token,user:u};
}
async function renderAdmin(msg){
  document.body.classList.add("admin-page");
  const seq=++adminRenderSeq;
  const access=await adminAccessState();
  if(seq!==adminRenderSeq)return;
  // Ordinary signed-in users do not belong on /admin: send them home
  // before any admin UI or data is rendered/loaded.
  if(access.state==="non-admin"){redirectHomeFromAdmin();return;}
  const el=document.getElementById("adminSection");el.style.display="block";
  // Unauthenticated (or identity unconfirmed) visitors only see the login
  // form; pending submissions and object management load for admins only.
  const token=access.state==="admin"?access.token:"";
  if(access.state==="unknown"&&!msg)msg="未能確認管理員身份，請重新登入 / Could not confirm admin identity, please sign in again";
  el.innerHTML='<div class="adminbar"><h2>Admin 後台 / Admin portal</h2>'
   +(token?'<span class="en" id="adminCountdown"></span><button class="logoutbtn" id="adminLogout" type="button">登出 / Logout</button>':"")+'</div>'
   +(msg?'<p class="en">'+esc(msg)+'</p>':"")
   +(token?"":'<p><button class="closebtn" id="authgearLogin" type="button">用 Authgear 登入 / Sign in with Authgear</button></p>')
   +'<form class="form" id="adminLogin"><label>Admin token（後備 / fallback）</label>'
   +'<input type="password" id="adminToken" value="" placeholder="'+(token?"已登入 / Signed in":"貼上 admin token")+'" autocomplete="current-password">'
   +'<p><button class="closebtn" type="submit">載入 / Load</button></p></form>'
   +(token?'<h3>渠道流量 / Channel traction（/go 連結點擊）</h3><div id="attributionList"></div>':"")
   +(token?'<h3 style="margin-top:32px">Beta waitlist 會員審核 / Beta waitlist members</h3><div id="memberList"></div>':"")
   +(token?'<h3 style="margin-top:32px">待審核提交 / Pending submissions</h3><div id="adminList"></div>':"")
   +(token?'<h3 style="margin-top:32px">物件管理 / Manage objects</h3>'
     +'<div class="adminsearch"><input type="text" id="objSearch" placeholder="搜尋物件：名稱 / 中文 / tags / Search objects">'
     +'<button class="editbtn" type="button" id="objSearchBtn">搜尋 / Search</button></div>'
     +'<div id="objList"></div><div id="objEditor"></div>':"");
  const ag=document.getElementById("authgearLogin");if(ag)ag.addEventListener("click",()=>authgearLogin());
  document.getElementById("adminLogin").addEventListener("submit",e=>{
    e.preventDefault();const v=document.getElementById("adminToken").value.trim();
    if(v){authClear();sessionStorage.setItem("hk3d-admin",v);sessionStorage.setItem("hk3d-admin-exp",String(Date.now()+ADMIN_TTL));}
    renderAdmin();
  });
  const lo=document.getElementById("adminLogout");if(lo)lo.addEventListener("click",()=>adminLogout());
  if(adminTimer)clearInterval(adminTimer);
  if(token){const tick=()=>{const c=document.getElementById("adminCountdown");if(!c)return;
     const left=Math.max(0,Number(authGet("hk3d-admin-exp")||0)-Date.now());
     if(left<=0){adminLogout("登入已過期（15 分鐘）/ Session expired");return;}
     c.textContent="登入剩餘 "+Math.floor(left/60000)+":"+String(Math.floor(left%60000/1000)).padStart(2,"0");};
   tick();adminTimer=setInterval(tick,1000);loadAttribution();loadMembers();loadPending();loadAdminObjects("");
   const sb=document.getElementById("objSearchBtn"),si=document.getElementById("objSearch");
   if(sb)sb.addEventListener("click",()=>loadAdminObjects(si.value.trim()));
   if(si)si.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();loadAdminObjects(si.value.trim());}});}
}
function aiLine(x){try{const a=JSON.parse(x.ai_classification||"null");if(!a)return '<p class="en">Clef AI: 未分類 / not classified</p>';
 if(a.error)return '<p class="en">Clef AI error: '+esc(a.error)+'</p>';
 const pc=v=>v==null?"-":Math.round(v*100)+"%";
 return '<p class="en"><b>Clef AI:</b> '+esc(a.recommendation)+" ("+pc(a.recommendation_probability)+", "+esc(a.gate)+") · category "+esc(a.category_suggestion||"-")+" "+pc(a.category_probability)+" · theme "+esc(a.theme_suggestion||"-")+" "+pc(a.theme_probability)+"<br>spam "+pc(a.spam_probability)+" · inappropriate "+pc(a.inappropriate_probability)+" · copyright risk "+pc(a.copyright_risk_probability)+(a.flags&&a.flags.length?" · ⚠ flags: "+esc(a.flags.join(", ")):"")+"</p>";}catch(e){return "";}}

async function loadAttribution(){
  const list=document.getElementById("attributionList");if(!list)return;list.innerHTML="Loading…";
  const r=await adminFetch("/api/admin/attribution?days=30");
  if(!r.ok){list.innerHTML="Error "+r.status;return;}
  const data=await r.json();
  let h='<p class="en">過去 30 日總點擊 / Total clicks (30d)：<b>'+(data.total||0)+'</b>（只記每日總數，唔存 IP／UA／referrer）</p>';
  if(data.by_channel&&data.by_channel.length){
    h+='<div class="objtablewrap"><table class="objtable"><thead><tr><th>Channel 渠道</th><th>Clicks 點擊</th><th>Link 連結</th></tr></thead><tbody>'
      +data.by_channel.map(x=>'<tr><td><b>'+esc(x.channel)+'</b></td><td>'+x.clicks+'</td><td>/go/'+esc(x.channel)+'</td></tr>').join("")
      +'</tbody></table></div>';
  }else h+='<p class="en">未有點擊 / No clicks yet</p>';
  h+='<p class="en">每條片用唔同連結，邊個渠道帶最多流量一睇就知：</p><p class="en">'
    +(data.links||[]).map(l=>esc(l.channel)+': <code>'+esc(l.url)+'</code>').join("<br>")
    +'</p><p class="en">去其他頁：/go/youtube/home · /go/threads/create · /go/x/object-243；分唔同片：/go/rednote?c=temple-v2</p>';
  list.innerHTML=h;
}
async function loadMembers(){
  const list=document.getElementById("memberList");if(!list)return;list.innerHTML="Loading…";
  const r=await adminFetch("/api/admin/members");
  if(!r.ok){list.innerHTML="Error "+r.status;return;}
  const data=await r.json();const c=data.counts||{};
  let h='<p class="en">Pending 待批：'+(c.pending||0)+' · Approved 已批：'+(c.approved||0)+' · Rejected 已拒：'+(c.rejected||0)+'</p>';
  if(!data.members.length)h+='<p class="en">未有會員申請 / No member applications yet</p>';
  h+=data.members.map(m=>'<div class="comment"><div class="cmeta"><b>'+esc(m.email||"(no email)")+'</b> '+esc(m.name||"")+' · '+esc(m.status)+' · '+esc(String(m.created_at||"").slice(0,16))+'</div>'
    +(m.status!=="approved"?'<button type="button" class="closebtn" data-member-approve="'+m.id+'">批准 Approve</button> ':"")
    +(m.status!=="rejected"?'<button type="button" class="search-shortcut" data-member-reject="'+m.id+'">拒絕 Reject</button>':"")
    +'</div>').join("");
  list.innerHTML=h;
  list.querySelectorAll("[data-member-approve],[data-member-reject]").forEach(btn=>btn.addEventListener("click",async()=>{
    const id=btn.dataset.memberApprove||btn.dataset.memberReject;
    const act=btn.dataset.memberApprove?"approve":"reject";
    btn.disabled=true;
    const rr=await adminFetch("/api/admin/members/"+id+"/"+act,{method:"POST"});
    if(rr.ok)loadMembers();else{btn.disabled=false;alert("Error "+rr.status);}
  }));
}
async function loadPending(){
  const list=document.getElementById("adminList");if(!list)return;list.innerHTML="Loading…";
  const r=await adminFetch("/api/submissions?status=pending");
  if(!r.ok){list.innerHTML="Error "+r.status+"（檢查 token / check token）";return;}
  const data=await r.json();
  if(!data.submissions.length){list.innerHTML="<p>冇待審核提交 / No pending submissions.</p>";return;}
  list.innerHTML='<p class="en">先審相片，再批准整個提交。未批准嘅相唔會公開做預覽圖。/ Review the photo first; only an approved photo is published as thumbnail.</p>'
   +data.submissions.map(x=>{const ps=x.preview_status||"pending";return '<div class="subcard" id="sub-'+x.id+'"><b>#'+x.id+" "+esc(x.name)+" / "+esc(x.title_zh)+'</b>'
   +'<p class="en">'+esc(x.category)+" · "+esc(x.themes||"-")+" · "+esc(x.author)+" · "+esc(x.licence)+" · "+esc(x.created_at)+'</p>'
   +'<p>'+esc(x.description||"")+'</p><p class="en">tags: '+esc(x.tags||"-")+'</p>'
   +aiLine(x)
   +'<div id="subprev-'+x.id+'"></div>'
   +(x.has_preview?'<div class="photobar"><span class="pstatus '+esc(ps)+'">相片 / Photo: '+esc(ps)+(x.preview_flag?" · "+esc(x.preview_flag):"")+'</span>'
     +'<button class="okbtn" onclick="reviewPhoto('+x.id+',\\'approve\\')">批准相片</button>'
     +'<button class="nobtn" onclick="reviewPhoto('+x.id+',\\'reject\\')">拒絕相片</button>'
     +'<button class="flagbtn" onclick="reviewPhoto('+x.id+',\\'flag\\')">⚠ 標記不當</button></div>'
     :'<p class="en">冇預覽相 / No preview photo</p>')
   +'<div class="photobar"><button class="okbtn" onclick="reviewSub('+x.id+',\\'approve\\')">批准提交 / Approve</button>'
   +'<button class="nobtn" onclick="reviewSub('+x.id+',\\'reject\\')">拒絕提交 / Reject</button></div></div>';}).join("");
  for(const x of data.submissions){
    const holder=document.getElementById("subprev-"+x.id);
    if(x.has_preview){
      const pr=await adminFetch("/api/submissions/"+x.id+"/file/preview");
      if(pr.ok){const img=document.createElement("img");img.className="photobig";img.alt="預覽相 / preview photo #"+x.id;
        img.title="撳一下放大 / Click to zoom";img.src=URL.createObjectURL(await pr.blob());
        img.addEventListener("click",()=>img.classList.toggle("zoom"));holder.appendChild(img);}
    }
    const mr=await adminFetch("/api/submissions/"+x.id+"/file/model");
    if(mr.ok){
      const mv=document.createElement("model-viewer");
      mv.src=URL.createObjectURL(await mr.blob());mv.setAttribute("camera-controls","");mv.setAttribute("autoplay","");mv.setAttribute("exposure","1.8");mv.setAttribute("environment-image","neutral");mv.setAttribute("shadow-intensity","0.6");mv.setAttribute("shadow-softness","0.8");mv.setAttribute("tone-mapping","neutral");
      mv.style.cssText="width:100%;height:300px;background:#f8fafc;border-radius:12px";
      holder.appendChild(mv);
    }
  }
}
async function reviewPhoto(id,action){
  let body=null;
  if(action==="flag"){const reason=prompt("標記原因 / Flag reason","inappropriate");if(reason===null)return;body=JSON.stringify({reason});}
  else if(!confirm(action+" photo of submission #"+id+"?"))return;
  const r=await adminFetch("/api/submissions/"+id+"/preview/"+action,{method:"POST",headers:{"Content-Type":"application/json"},body});
  const data=await r.json().catch(()=>({}));
  alert(r.ok?("相片狀態 / Photo: "+data.preview_status):("Error "+r.status+" "+(data.error||"")));
  loadPending();
}
async function reviewSub(id,action){
  if(!confirm(action+" submission #"+id+"?"))return;
  const r=await adminFetch("/api/submissions/"+id+"/"+action,{method:"POST"});
  const data=await r.json().catch(()=>({}));
  alert(r.ok?("OK "+JSON.stringify(data)):("Error "+r.status+" "+(data.error||"")));
  loadPending();
}

// ---- Admin object manager: list/search, edit metadata, replace GLB/preview, delete ----
let adminObjects=[];
async function loadAdminObjects(q){
  const list=document.getElementById("objList");if(!list)return;list.innerHTML="Loading…";
  const r=await adminFetch("/api/objects?limit=200"+(q?"&q="+encodeURIComponent(q):""));
  if(!r.ok){list.innerHTML="Error "+r.status;return;}
  const data=await r.json();adminObjects=data.objects||[];
  const total=data.pagination?data.pagination.total:adminObjects.length;
  list.innerHTML='<p class="en">'+adminObjects.length+" / "+total+" 件物件 / objects</p>"
   +(adminObjects.length?'<div class="objtablewrap"><table class="objtable"><thead><tr><th></th><th>ID</th><th>Name</th><th>中文名</th><th class="hide-sm">Category</th><th class="hide-sm">Themes</th><th class="hide-sm">Author</th><th></th></tr></thead><tbody>'
     +adminObjects.map(x=>'<tr>'
     +'<td>'+(x.thumbnail_url?'<img src="'+esc(x.thumbnail_url)+'" alt="" loading="lazy">':"")+'</td>'
     +'<td>#'+x.id+'</td><td><b>'+esc(x.name)+'</b></td><td>'+esc(x.title_zh||"")+'</td>'
     +'<td class="hide-sm">'+esc(x.category||"")+'</td><td class="hide-sm">'+esc(x.themes||"-")+'</td><td class="hide-sm">'+esc(x.author||"")+'</td>'
     +'<td><button class="editbtn" type="button" onclick="editObject('+x.id+')">編輯 / Edit</button></td></tr>').join("")
     +'</tbody></table></div>'
     :"<p>冇結果 / No results.</p>");
}
function efField(label,id,val,area){
  return '<label>'+label+'</label>'+(area
    ?'<textarea id="'+id+'" rows="4">'+esc(val||"")+'</textarea>'
    :'<input type="text" id="'+id+'" value="'+esc(val||"")+'">');
}
function editObject(id){
  const x=adminObjects.find(o=>o.id===id);const ed=document.getElementById("objEditor");if(!x||!ed)return;
  ed.innerHTML='<div class="subcard"><h3>編輯物件 / Edit object #'+id+'</h3><form class="form" id="objEditForm">'
   +efField("Name（英文名）","ef-name",x.name)
   +efField("中文名 title_zh","ef-title",x.title_zh)
   +efField("Category 類別","ef-category",x.category)
   +efField("Themes 主題（逗號分隔 slugs）","ef-themes",x.themes)
   +efField("Description 描述","ef-desc",x.description,true)
   +efField("Tags 標籤","ef-tags",x.tags)
   +efField("Author 作者","ef-author",x.author)
   +efField("Licence 授權","ef-licence",x.licence)
   +'<label>換 GLB 模型 / Replace GLB（max 20MB，唔揀就保留原檔）</label><input type="file" id="ef-model" accept=".glb,model/gltf-binary">'
   +'<label>換預覽圖 / Replace preview（JPG/PNG/WebP，max 5MB）</label><input type="file" id="ef-preview" accept="image/jpeg,image/png,image/webp">'
   +(x.thumbnail_url?'<p><img src="'+esc(x.thumbnail_url)+'" alt="" style="max-width:220px;border-radius:10px"></p>':"")
   +'<p class="en">model: '+esc(x.model_url||"-")+'</p>'
   +'<div class="photobar"><button class="okbtn" type="submit">儲存 / Save</button>'
   +'<button class="nobtn" type="button" id="ef-delete">刪除物件 / Delete</button>'
   +'<button class="editbtn" type="button" id="ef-cancel">取消 / Cancel</button></div>'
   +'<p class="en" id="ef-msg"></p></form></div>';
  ed.scrollIntoView({behavior:"smooth"});
  document.getElementById("ef-cancel").addEventListener("click",()=>{ed.innerHTML="";});
  document.getElementById("ef-delete").addEventListener("click",()=>deleteObject(id,x.name));
  document.getElementById("objEditForm").addEventListener("submit",e=>{e.preventDefault();saveObject(id);});
}
async function saveObject(id){
  const msg=document.getElementById("ef-msg");msg.textContent="儲存中 / Saving…";
  const v=k=>document.getElementById(k).value.trim();
  const body={name:v("ef-name"),title_zh:v("ef-title"),category:v("ef-category"),themes:v("ef-themes"),
    description:v("ef-desc"),tags:v("ef-tags"),author:v("ef-author"),licence:v("ef-licence")};
  if(!body.name){msg.textContent="Name 唔可以空 / Name required";return;}
  const r=await adminFetch("/api/objects/"+id,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const data=await r.json().catch(()=>({}));
  if(!r.ok){msg.textContent="Error "+r.status+" "+(data.error||"");return;}
  const model=document.getElementById("ef-model").files[0];
  const preview=document.getElementById("ef-preview").files[0];
  if(model||preview){
    msg.textContent="上載新檔中 / Uploading files…";
    const fd=new FormData();if(model)fd.append("model",model);if(preview)fd.append("preview",preview);
    const fr=await adminFetch("/api/objects/"+id+"/files",{method:"POST",body:fd});
    const fdata=await fr.json().catch(()=>({}));
    if(!fr.ok){msg.textContent="資料已儲存，但換檔失敗 / Metadata saved, file replace failed: "+fr.status+" "+(fdata.error||"");loadAdminObjects("");return;}
  }
  msg.textContent="已儲存 / Saved ✓";
  const si=document.getElementById("objSearch");
  loadAdminObjects(si?si.value.trim():"");
}
async function deleteObject(id,name){
  if(!confirm("刪除物件 #"+id+" "+name+"？連 GLB／預覽檔一齊刪，冇得復原。 Delete object #"+id+" permanently?"))return;
  const r=await adminFetch("/api/objects/"+id,{method:"DELETE"});
  const data=await r.json().catch(()=>({}));
  alert(r.ok?("已刪除 / Deleted #"+id):("Error "+r.status+" "+(data.error||"")));
  if(r.ok){document.getElementById("objEditor").innerHTML="";
    const si=document.getElementById("objSearch");loadAdminObjects(si?si.value.trim():"");}
}
authgearHandleCallback().then(async done=>{renderAuthArea();if(!done)await refreshProfile();renderAuthArea();if(location.pathname==="/admin"&&!done)renderAdmin();});
applyLang();
load().catch(e=>{count.textContent=t().loadFail+e.message});
window.addEventListener("pageshow",e=>{if(e.persisted){applyLang();if(!loaded)load().catch(err=>{count.textContent=t().loadFail+err.message});else render();renderAuthArea();}});
</script></body></html>`;

const SITE="https://hk-3d-objects-web.taigu3103.workers.dev";
const API_BASE="https://hk-3d-objects-api.taigu3103.workers.dev";
const OG_IMG="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/cup-preview.jpg";
const SEO={
 en:{title:"Hong Kong 3D Asset Database — Find the 3D asset you want",desc:"Search and download 3D assets of everyday Hong Kong objects: cha chaan teng, convenience stores, transport, street and culture. Real GLB models included."},
 "zh-Hant":{title:"香港 3D 資產資料庫 — 搵你要嘅 3D 資產",desc:"搜尋及下載香港常見物件 3D 資產：茶餐廳、便利店、交通、街道與文化，附真 GLB 模型。"},
 "zh-Hans":{title:"香港 3D 资产资料库 — 找到你想要的 3D 资产",desc:"搜索及下载香港常见物件 3D 资产：茶餐厅、便利店、交通、街道与文化，附真 GLB 模型。"}
};
const escHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function getObjects(env){try{const r=await env.API.fetch("https://api/api/objects");const d=await r.json();return d.objects||[];}catch(e){return[];}}

const LEGAL={
 en:{terms:{title:"Terms of Service",updated:"Last updated: 19 December 2026 (draft)",body:[
  ["1. The service","The Hong Kong 3D Asset Database (the “Site”) lets you browse, preview and, after creating an account, download 3D models of Hong Kong objects. By creating an account or downloading an asset you agree to these Terms and the Privacy Policy."],
  ["2. Accounts","Downloads require an account provided through Authgear. Keep your login details secure; you are responsible for activity under your account. Provide accurate information and do not impersonate others."],
  ["3. Licence per asset","Each asset carries its own licence shown on its page (for example CC0, CC BY, CC BY-NC, or “own scan / check before commercial use”). That licence governs your use of that asset and overrides any general statement here. If a licence says check before commercial use, do not use the asset commercially until you have permission. Keep attribution where the licence requires it."],
  ["4. Accuracy","Many assets are stylised procedural models or reconstructions, not scan-accurate, and previews may differ from the downloaded file. Assets are provided “as is” without warranty of any kind, including fitness for a particular purpose, accuracy of dimensions, or freedom from third-party rights beyond the stated licence."],
  ["5. Your submissions","If you submit a model, you confirm you made it or have the rights to share it under the licence you select, and you grant the Site a non-exclusive right to host, preview and distribute it under that licence. Submissions are reviewed before publishing and may be rejected or removed at any time. Do not submit content that infringes copyright, trademarks or privacy rights, or that is unlawful or offensive."],
  ["6. Acceptable use","Do not scrape the Site at abusive rates, attempt to bypass login or download controls, redistribute assets in a way their licence forbids, or misrepresent an asset’s origin or licence. We may suspend accounts that break these Terms."],
  ["7. Liability","To the extent permitted by law, the Site operator is not liable for losses arising from use of the Site or assets. Nothing in these Terms limits liability that cannot be limited by law."],
  ["8. Changes","We may update these Terms; the version date above will change. Continuing to use the Site after an update means you accept the updated Terms. Hong Kong law governs these Terms."]]},
 privacy:{title:"Privacy Policy",updated:"Last updated: 19 December 2026 (draft)",body:[
  ["1. What we collect","Account data handled by Authgear (such as email and login identifiers), your language and consent choices stored in your browser, submissions you upload (model, preview image, name, author and licence), and basic technical logs such as IP-derived hashes used for rate limiting."],
  ["2. Why","To provide login and downloads, review and publish submissions, prevent spam and abuse, and operate and improve the Site."],
  ["3. Processors","Authentication is provided by Authgear; hosting, database and file storage by Cloudflare. Their processing is subject to their own terms and privacy policies. We do not sell personal data."],
  ["4. Cookies and local storage","The Site stores your language preference, consent record and login session in your browser. Authgear may set its own cookies during login."],
  ["5. Retention","Account data is kept while your account exists. Rejected submissions are deleted; published submissions remain until removed. Rate-limit hashes are kept only as long as needed for abuse prevention."],
  ["6. Your rights","You may request access to, correction or deletion of your personal data, and deletion of your account or submissions, by contacting the Site operator. Published assets already downloaded by others under their licence cannot be recalled."],
  ["7. Security and changes","We use access controls and review before publishing, but no system is perfectly secure. We may update this Policy; the version date above will change."]]}},
 "zh-Hant":{terms:{title:"服務條款",updated:"最後更新：2026 年 12 月 19 日（草稿）",body:[
  ["1. 服務","香港 3D 資產資料庫（「本網站」）讓你瀏覽、預覽香港物件的 3D 模型，建立帳戶後可下載。建立帳戶或下載資產即代表你同意本條款及私隱政策。"],
  ["2. 帳戶","下載需要經 Authgear 提供的帳戶。請妥善保管登入資料，你須為帳戶下的活動負責。請提供準確資料，不得冒充他人。"],
  ["3. 每件資產的授權","每件資產有其頁面所示的授權（例如 CC0、CC BY、CC BY-NC，或「自有掃描／商用前請確認」）。該授權規管你對該資產的使用，並優先於本條款的一般說明。如授權寫明商用前請確認，未獲許可前不得作商業用途。授權要求標示出處時，必須保留標示。"],
  ["4. 準確性","許多資產是風格化程序模型或重組，並非掃描精確版，預覽可能與下載檔案有差異。資產按「現狀」提供，不作任何保證，包括特定用途適用性、尺寸準確性，或超出所述授權的第三方權利。"],
  ["5. 你的提交","提交模型即確認該模型由你製作，或你有權按所選授權分享，並授予本網站非獨家權利，按該授權託管、預覽及分發。提交會先審核才公開，並可隨時被拒絕或移除。不得提交侵犯版權、商標或私隱權，或違法、冒犯的內容。"],
  ["6. 可接受使用","不得以濫用速度抓取本網站、試圖繞過登入或下載控制、以授權禁止的方式再分發資產，或誤報資產來源或授權。違反本條款的帳戶可被暫停。"],
  ["7. 責任","在法律容許範圍內，本網站營運者不對使用本網站或資產引致的損失負責。本條款不限制法律上不可限制的責任。"],
  ["8. 更改","我們可更新本條款，版本日期會隨之更改。更新後繼續使用即代表接受新條款。本條款受香港法律規管。"]]},
 privacy:{title:"私隱政策",updated:"最後更新：2026 年 12 月 19 日（草稿）",body:[
  ["1. 收集甚麼","由 Authgear 處理的帳戶資料（例如電郵及登入識別碼）、儲存在瀏覽器的語言與同意選擇、你上載的提交（模型、預覽圖、名稱、作者及授權），以及基本技術紀錄，例如用於速率限制的 IP 雜湊值。"],
  ["2. 用途","提供登入與下載、審核及公開提交、防止垃圾與濫用，以及營運和改善本網站。"],
  ["3. 處理者","認證由 Authgear 提供；託管、資料庫及檔案儲存由 Cloudflare 提供。其處理受其自身條款及私隱政策規管。我們不出售個人資料。"],
  ["4. Cookie 與本機儲存","本網站會在瀏覽器儲存語言偏好、同意紀錄及登入工作階段。Authgear 登入時可能設定其 cookie。"],
  ["5. 保留","帳戶資料在帳戶存在期間保留。被拒絕的提交會刪除；已公開提交保留至移除為止。速率限制雜湊只保留至防濫用所需期間。"],
  ["6. 你的權利","你可聯絡本網站營運者，要求查閱、更正或刪除個人資料，以及刪除帳戶或提交。已被他人按授權下載的已公開資產無法收回。"],
  ["7. 安全與更改","我們使用存取控制及公開前審核，但沒有系統絕對安全。我們可更新本政策，版本日期會隨之更改。"]]}},
 "zh-Hans":{terms:{title:"服务条款",updated:"最后更新：2026 年 12 月 19 日（草稿）",body:[
  ["1. 服务","香港 3D 资产资料库（「本网站」）让你浏览、预览香港物件的 3D 模型，创建账户后可下载。创建账户或下载资产即代表你同意本条款及隐私政策。"],
  ["2. 账户","下载需要经 Authgear 提供的账户。请妥善保管登录资料，你须为账户下的活动负责。请提供准确资料，不得冒充他人。"],
  ["3. 每件资产的授权","每件资产有其页面所示的授权（例如 CC0、CC BY、CC BY-NC，或「自有扫描／商用前请确认」）。该授权规管你对该资产的使用，并优先于本条款的一般说明。如授权写明商用前请确认，未获许可前不得作商业用途。授权要求标示出处时，必须保留标示。"],
  ["4. 准确性","许多资产是风格化程序模型或重组，并非扫描精确版，预览可能与下载文件有差异。资产按「现状」提供，不作任何保证，包括特定用途适用性、尺寸准确性，或超出所述授权的第三方权利。"],
  ["5. 你的提交","提交模型即确认该模型由你制作，或你有权按所选授权分享，并授予本网站非独家权利，按该授权托管、预览及分发。提交会先审核才公开，并可随时被拒绝或移除。不得提交侵犯版权、商标或隐私权，或违法、冒犯的内容。"],
  ["6. 可接受使用","不得以滥用速度抓取本网站、试图绕过登录或下载控制、以授权禁止的方式再分发资产，或误报资产来源或授权。违反本条款的账户可被暂停。"],
  ["7. 责任","在法律容许范围内，本网站运营者不对使用本网站或资产引致的损失负责。本条款不限制法律上不可限制的责任。"],
  ["8. 更改","我们可更新本条款，版本日期会随之更改。更新后继续使用即代表接受新条款。本条款受香港法律规管。"]]},
 privacy:{title:"隐私政策",updated:"最后更新：2026 年 12 月 19 日（草稿）",body:[
  ["1. 收集什么","由 Authgear 处理的账户资料（例如电邮及登录识别码）、储存在浏览器的语言与同意选择、你上传的提交（模型、预览图、名称、作者及授权），以及基本技术记录，例如用于速率限制的 IP 哈希值。"],
  ["2. 用途","提供登录与下载、审核及公开提交、防止垃圾与滥用，以及运营和改善本网站。"],
  ["3. 处理者","认证由 Authgear 提供；托管、数据库及文件存储由 Cloudflare 提供。其处理受其自身条款及隐私政策规管。我们不出售个人资料。"],
  ["4. Cookie 与本地存储","本网站会在浏览器存储语言偏好、同意记录及登录会话。Authgear 登录时可能设置其 cookie。"],
  ["5. 保留","账户资料在账户存在期间保留。被拒绝的提交会删除；已公开提交保留至移除为止。速率限制哈希只保留至防滥用所需期间。"],
  ["6. 你的权利","你可联系本网站运营者，要求查阅、更正或删除个人资料，以及删除账户或提交。已被他人按授权下载的已公开资产无法召回。"],
  ["7. 安全与更改","我们使用访问控制及公开前审核，但没有系统绝对安全。我们可更新本政策，版本日期会随之更改。"]]}}
};
function legalPage(kind,lang,site){
 const doc=(LEGAL[lang]||LEGAL.en)[kind];
 const home=lang==="en"?"Back to assets":lang==="zh-Hant"?"返回資產":"返回资产";
 const other=kind==="terms"?"privacy":"terms";
 const otherLabel=(LEGAL[lang]||LEGAL.en)[other].title;
 const html='<!DOCTYPE html><html lang="'+lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
  +'<title>'+escHtml(doc.title)+' — Hong Kong 3D Asset Database</title>'
  +"<link rel=\"icon\" type=\"image/svg+xml\" href=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpolygon points='32,4 58,19 32,34 6,19' fill='%2338bdf8'/%3E%3Cpolygon points='6,19 32,34 32,60 6,45' fill='%232563eb'/%3E%3Cpolygon points='58,19 32,34 32,60 58,45' fill='%23dc2626'/%3E%3C/svg%3E\">"
  +'<link rel="canonical" href="'+site+'/'+kind+'?lang='+lang+'">'
  +'<link rel="alternate" hreflang="en" href="'+site+'/'+kind+'?lang=en">'
  +'<link rel="alternate" hreflang="zh-Hant" href="'+site+'/'+kind+'?lang=zh-Hant">'
  +'<link rel="alternate" hreflang="zh-Hans" href="'+site+'/'+kind+'?lang=zh-Hans">'
  +'<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang HK","PingFang SC","Microsoft JhengHei","Microsoft YaHei",sans-serif;background:#fbfcfe;color:#0b1220}.legalpage{max-width:820px;margin:auto;padding:36px 24px 64px;line-height:1.75}.legalpage h1{font-size:40px;letter-spacing:-.02em}.legalpage h2{margin-top:30px;font-size:21px}.legalpage p{color:#334155}a{color:#2563eb}.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px}</style></head><body>'
  +'<main class="legalpage"><div class="top"><a href="/?lang='+lang+'">← '+escHtml(home)+'</a><span><a href="/'+kind+'?lang=en">EN</a> · <a href="/'+kind+'?lang=zh-Hant">繁體</a> · <a href="/'+kind+'?lang=zh-Hans">簡體</a></span></div>'
  +'<h1>'+escHtml(doc.title)+'</h1><p>'+escHtml(doc.updated)+'</p>'
  +doc.body.map(sec=>'<h2>'+escHtml(sec[0])+'</h2><p>'+escHtml(sec[1])+'</p>').join("")
  +'<h2>'+escHtml(lang==="en"?"Contact":lang==="zh-Hant"?"聯絡":"联系")+'</h2><p>'+escHtml(lang==="en"?"For questions about these terms, privacy, licensing or takedown requests, email ":lang==="zh-Hant"?"如對本條款、私隱、授權或下架要求有疑問，請電郵 ":"如对本条款、隐私、授权或下架要求有疑问，请电邮 ")+'<a href="mailto:taigu3103@gmail.com">taigu3103@gmail.com</a>'+(lang==="en"?".":"。")+'</p>'
  +'<p><a href="/'+other+'?lang='+lang+'">'+escHtml(otherLabel)+'</a></p></main></body></html>';
 return new Response(html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=3600"}});
}
const API_DOCS_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>API — Hong Kong 3D Asset Database</title>
<meta name="description" content="Open REST API for Hong Kong 3D assets: objects, themes, natural-language search. No API key for public reads, CORS enabled.">
<link rel="canonical" href="https://hk-3d-objects-web.taigu3103.workers.dev/api-docs">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Hong Kong 3D Asset Database">
<meta property="og:title" content="API — Hong Kong 3D Asset Database">
<meta property="og:description" content="Open REST API and MCP for Hong Kong 3D assets. No API key for public reads.">
<meta property="og:url" content="https://hk-3d-objects-web.taigu3103.workers.dev/api-docs">
<meta property="og:image" content="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/cup-preview.jpg">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"TechArticle","headline":"Hong Kong 3D Asset Database API","url":"https://hk-3d-objects-web.taigu3103.workers.dev/api-docs","inLanguage":"en","isPartOf":{"@type":"WebSite","name":"Hong Kong 3D Asset Database","url":"https://hk-3d-objects-web.taigu3103.workers.dev/"}}</script>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpolygon points='32,4 58,19 32,34 6,19' fill='%2338bdf8'/%3E%3Cpolygon points='6,19 32,34 32,60 6,45' fill='%232563eb'/%3E%3Cpolygon points='58,19 32,34 32,60 58,45' fill='%23dc2626'/%3E%3C/svg%3E">
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang HK","Microsoft JhengHei",sans-serif;background:#fbfcfe;color:#0b1220;line-height:1.65}
main{max-width:900px;margin:auto;padding:36px 24px 72px}h1{font-size:42px;letter-spacing:-.02em;margin:10px 0}h2{margin-top:38px;font-size:24px}h3{margin-top:26px;font-size:17px}
a{color:#2563eb}code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.92em;background:#eef2ff;padding:2px 6px;border-radius:6px}
pre{background:#0f172a;color:#e2e8f0;border-radius:14px;padding:18px;overflow:auto;font-size:13.5px;line-height:1.55}pre code{background:none;color:inherit;padding:0}
table{border-collapse:collapse;width:100%;margin:14px 0;font-size:14.5px}th,td{border-bottom:1px solid #e2e8f0;text-align:left;padding:10px 8px;vertical-align:top}
.method{font-weight:800;color:#16a34a}.post{color:#d97706}.note{background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:14px 18px}
.top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px}.muted{color:#64748b}</style></head><body>
<main>
<div class="top"><a href="/">← Hong Kong 3D Asset Database</a><span><a href="/openapi.json">OpenAPI JSON</a> · <a href="/terms">Terms</a> · <a href="/privacy">Privacy</a></span></div>
<h1>Open API</h1>
<p>Free read access to the Hong Kong 3D asset catalogue. <strong>No API key</strong> for public reads, <strong>CORS open</strong> (<code>Access-Control-Allow-Origin: *</code>), JSON everywhere.</p>
<p>Base URL<br><code>https://hk-3d-objects-api.taigu3103.workers.dev</code><br>
Machine-readable spec: <a href="/openapi.json">/openapi.json</a> (OpenAPI 3.0.3) · also at the API origin <code>/openapi.json</code>.</p>

<h2>Endpoints (v1)</h2>
<table><tr><th>Method</th><th>Path</th><th>What</th></tr>
<tr><td class="method">GET</td><td><code>/api/v1/objects</code></td><td>List objects, paginated. Filters: <code>category</code>, <code>theme</code>, <code>q</code> (keyword).</td></tr>
<tr><td class="method">GET</td><td><code>/api/v1/objects/{id}</code></td><td>One object by id.</td></tr>
<tr><td class="method">GET</td><td><code>/api/v1/themes</code></td><td>Theme slugs with counts, paginated.</td></tr>
<tr><td class="method">GET</td><td><code>/api/v1/search?q=…</code></td><td>Natural-language search, Cantonese / Chinese / English. Returns interpreted intent + ranked objects.</td></tr>
<tr><td class="method">GET</td><td><code>/api/v1/objects/{id}/download?format=glb|usdz</code></td><td>Download model file. <strong>Login required</strong> (see Auth).</td></tr>
<tr><td class="method post">POST</td><td><code>/api/v1/submissions</code></td><td>Submit a GLB for human review (multipart form). Max 5/hour/IP.</td></tr>
<tr><td class="method">GET</td><td><code>/api/v1/objects/{id}/comments</code></td><td>List comments on an object, paginated. Public.</td></tr>
<tr><td class="method post">POST</td><td><code>/api/v1/objects/{id}/comments</code></td><td>Post a comment <code>{"body":"…"}</code>. <strong>Login required</strong> (Authgear JWT). Max 1000 chars, 10/hour.</td></tr>
<tr><td class="method">DELETE</td><td><code>/api/v1/objects/{id}/comments/{commentId}</code></td><td>Delete a comment. Admin only.</td></tr>
</table>
<p class="muted">Legacy unversioned <code>/api/objects</code>, <code>/api/themes</code>, <code>/api/search</code> still work; new integrations should use <code>/api/v1/</code>.</p>

<h2>Pagination</h2>
<p><code>limit</code> 1–200 (default 50) and <code>offset</code> ≥ 0 on list/search/themes. Invalid values return <code>400</code>. Responses carry <code>pagination {limit, offset, total, has_more, next_offset, prev_offset}</code>, an <code>X-Total-Count</code> header and <code>Link: rel="next"/"prev"</code> headers.</p>
<pre><code>GET /api/v1/objects?theme=transport&amp;limit=2&amp;offset=0

{
  "objects": [ { "id": 5, "name": "Star Ferry", "title_zh": "天星小輪", ... } ],
  "pagination": { "limit": 2, "offset": 0, "total": 10,
                  "has_more": true, "next_offset": 2, "prev_offset": null }
}</code></pre>

<h2>Object fields</h2>
<p><code>id, name, title_zh, category, themes</code> (comma-separated slugs)<code>, description, tags, author, licence, model_url, thumbnail_url, created_at, updated_at</code>. <code>model_url</code> / <code>thumbnail_url</code> may be empty for placeholder entries. Many models are stylised procedural reconstructions, not scan-accurate — check <code>description</code>.</p>
<div class="note"><strong>Licence:</strong> each asset carries its own <code>licence</code> field. That licence governs use of that asset. If it says check before commercial use, do not use it commercially without permission. Keep attribution where required.</div>

<h2>Examples</h2>
<h3>curl</h3>
<pre><code># List transport assets, first page
curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/objects?theme=transport&amp;limit=10"

# One object
curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/objects/1"

# Natural-language search (Cantonese)
curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/search?q=%E8%8C%B6%E9%A4%90%E5%BB%B3%E9%A3%B2%E5%98%A2"</code></pre>
<h3>JavaScript (browser or Node, CORS-safe)</h3>
<pre><code>const API = "https://hk-3d-objects-api.taigu3103.workers.dev";

const res = await fetch(API + "/api/v1/search?q=" + encodeURIComponent("交通工具") + "&amp;limit=10");
const data = await res.json();
console.log(data.interpreted, data.objects.map(o =&gt; o.name));

// Page through everything
let offset = 0, all = [];
while (true) {
  const page = await (await fetch(API + "/api/v1/objects?limit=100&amp;offset=" + offset)).json();
  all.push(...page.objects);
  if (!page.pagination.has_more) break;
  offset = page.pagination.next_offset;
}</code></pre>
<h3>Python</h3>
<pre><code>import requests

API = "https://hk-3d-objects-api.taigu3103.workers.dev"

r = requests.get(API + "/api/v1/objects", params={"theme": "cha-chaan-teng", "limit": 10}, timeout=15)
r.raise_for_status()
for obj in r.json()["objects"]:
    print(obj["id"], obj["name"], obj["title_zh"], obj["licence"])

r = requests.get(API + "/api/v1/search", params={"q": "something to drink"}, timeout=15)
print([o["name"] for o in r.json()["objects"]])</code></pre>

<h2>Comments &amp; MCP</h2>
<p>Anyone can read comments; posting needs a logged-in account. AI clients can use the MCP server at <code>POST https://hk-3d-objects-api.taigu3103.workers.dev/mcp</code> — tools include <code>list_comments</code> and <code>add_comment</code> (pass your Authgear JWT as <code>auth_token</code>), plus search and GLB upload for review.</p>
<h2>Auth &amp; downloads</h2>
<p>Reads need no auth. <strong>Downloads require a logged-in account</strong> on this site: send the Authgear JWT as <code>Authorization: Bearer &lt;token&gt;</code> to <code>GET /api/v1/objects/{id}/download?format=glb</code> (or <code>usdz</code> where available). Without a valid token you get <code>401 {"error":"login_required"}</code>. Metadata and preview thumbnails stay public so you can build galleries and search UIs freely. Admin write endpoints are not public.</p>

<h2>Rate limits &amp; fair use</h2>
<p>Please stay under roughly <strong>60 requests/minute per IP</strong> for reads and cache responses (the catalogue changes slowly); abusive traffic may receive <code>429</code>. Submissions are hard-limited to <strong>5 per hour per IP</strong> (<code>429</code>), GLB ≤ 20MB, preview ≤ 5MB (<code>413</code>).</p>

<h2>Status codes</h2>
<table><tr><th>Code</th><th>Meaning</th></tr>
<tr><td>200</td><td>OK</td></tr>
<tr><td>201</td><td>Submission accepted, pending review</td></tr>
<tr><td>400</td><td>Bad request: missing/invalid parameter, invalid pagination or id, validation failed</td></tr>
<tr><td>401</td><td>Login required (download) or unauthorized</td></tr>
<tr><td>404</td><td>Object / file / route not found</td></tr>
<tr><td>405</td><td>Method not allowed (see <code>Allow</code> header)</td></tr>
<tr><td>409</td><td>Conflict (e.g. submission no longer pending)</td></tr>
<tr><td>413</td><td>Upload too large</td></tr>
<tr><td>429</td><td>Rate limited</td></tr>
</table>
<p class="muted">Errors are JSON: <code>{"error": "...", "message": "..."}</code>.</p>
</main></body></html>`;

const CONNECT_HTML = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>連接你的 AI agent — 香港 3D 資產資料庫</title>
<meta name="description" content="Copy and paste MCP or REST API instructions to connect Claude, Cursor or any AI agent to the Hong Kong 3D Asset Database.">
<link rel="canonical" href="https://hk-3d-objects-web.taigu3103.workers.dev/connect">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="香港 3D 資產資料庫">
<meta property="og:title" content="連接你的 AI agent — 香港 3D 資產資料庫">
<meta property="og:description" content="複製 MCP 或 REST API 指示，連接 Claude、Cursor 或任何 AI agent 到香港 3D 資產資料庫。">
<meta property="og:url" content="https://hk-3d-objects-web.taigu3103.workers.dev/connect">
<meta property="og:image" content="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/cup-preview.jpg">
<meta property="og:locale" content="zh_HK">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"TechArticle","headline":"連接你的 AI agent — 香港 3D 資產資料庫","url":"https://hk-3d-objects-web.taigu3103.workers.dev/connect","inLanguage":"zh-Hant","isPartOf":{"@type":"WebSite","name":"Hong Kong 3D Asset Database","url":"https://hk-3d-objects-web.taigu3103.workers.dev/"}}</script>
<style>*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang HK","Microsoft JhengHei",sans-serif;background:#fbfcfe;color:#0b1220;line-height:1.65}main{max-width:900px;margin:auto;padding:36px 24px 72px}h1{font-size:42px;letter-spacing:-.02em;margin:10px 0}h2{margin-top:38px;font-size:24px}a{color:#2563eb}code{font-family:ui-monospace,Menlo,monospace;background:#eef2ff;padding:2px 6px;border-radius:6px}.card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;margin:16px 0}.copywrap{position:relative}pre{background:#0f172a;color:#e2e8f0;border-radius:14px;padding:18px;overflow:auto;font-size:13.5px;line-height:1.55;white-space:pre-wrap;word-break:break-word}button.copy{position:absolute;top:10px;right:10px;background:#2563eb;color:#fff;border:0;border-radius:999px;padding:7px 14px;font-weight:700;cursor:pointer}.note{background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:14px 18px}.top{display:flex;justify-content:space-between;flex-wrap:wrap;font-size:14px}</style></head><body><main>
<div class="top"><a href="/">← 香港 3D 資產資料庫</a><span><a href="/api-docs">API 文件</a> · <a href="/openapi.json">OpenAPI JSON</a></span></div>
<h1>連接你的 AI agent</h1>
<p>撳「複製」，貼去你嘅 AI agent 就得。唔使 API key 就搜尋到資產；投稿會入審核，唔會即時公開。</p>
<div class="card"><h2>1. 貼俾任何 AI agent</h2><p>ChatGPT、Claude、Gemini、Cursor Chat 都得：</p>
<div class="copywrap"><button class="copy" data-copy="prompt">複製</button><pre id="prompt">請連接香港 3D 資產資料庫。
MCP server（Streamable HTTP）: https://hk-3d-objects-api.taigu3103.workers.dev/mcp
REST API base: https://hk-3d-objects-api.taigu3103.workers.dev
OpenAPI: https://hk-3d-objects-web.taigu3103.workers.dev/openapi.json
工具：search_objects、natural_search、get_object、list_themes、upload_submission、list_comments、add_comment。
公開讀取唔使 API key。搜尋例子：GET /api/v1/search?q=茶餐廳飲嘢
投稿 GLB 用 upload_submission，會入人工審核。留言同下載要登入網站後嘅 Authgear JWT，唔好叫我喺 chat 貼密碼。</pre></div></div>
<div class="card"><h2>2. Claude Code</h2><div class="copywrap"><button class="copy" data-copy="claude">複製</button><pre id="claude">claude mcp add --transport http hk-3d-objects https://hk-3d-objects-api.taigu3103.workers.dev/mcp</pre></div>
<p>加完之後直接講：「幫我搵茶餐廳嘅 3D 資產」。</p></div>
<div class="card"><h2>3. Cursor</h2><p>貼入 <code>.cursor/mcp.json</code>：</p>
<div class="copywrap"><button class="copy" data-copy="cursor">複製</button><pre id="cursor">{
  "mcpServers": {
    "hk-3d-objects": {
      "url": "https://hk-3d-objects-api.taigu3103.workers.dev/mcp"
    }
  }
}</pre></div></div>
<div class="card"><h2>4. 冇 MCP？用 REST API</h2>
<div class="copywrap"><button class="copy" data-copy="curl">複製</button><pre id="curl">curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/search?q=%E8%8C%B6%E9%A4%90%E5%BB%B3%E9%A3%B2%E5%98%A2&amp;limit=10"
curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/objects?theme=transport&amp;limit=10"
curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/objects/239/comments"</pre></div>
<p>完整文件：<a href="/api-docs">/api-docs</a></p></div>
<div class="note"><strong>權限：</strong>搜尋、睇資產、睇留言公開。投稿入審核（每 IP 每小時 5 次，GLB ≤ 20MB）。留言同下載要登入；JWT 係登入憑證，唔好公開分享。</div>
<script>document.querySelectorAll("[data-copy]").forEach(function(b){b.addEventListener("click",async function(){var t=document.getElementById(b.dataset.copy).innerText;try{await navigator.clipboard.writeText(t);b.textContent="已複製 ✓";}catch(e){b.textContent="複製失敗";}setTimeout(function(){b.textContent="複製";},2000);});});<\/script>
</main></body></html>`;

const VIBE_HEADINGS = {en:"Design a Hong Kong object","zh-Hant":"設計你的香港物件","zh-Hans":"设计你的香港物件"};
const CREATE_HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${VIBE_HEADINGS["zh-Hant"]} · HK3D</title>
<meta name="description" content="用一句說話生成香港 3D 物件，調整到滿意，再提交到香港 3D 資產資料庫審核。">
<style>
:root{--blue:#174dde;--ink:#14223c;--mut:#4d607c;--line:#d9e2ee;--bg:#f2f5fa}
*{box-sizing:border-box}
body{margin:0;color:var(--ink);background:var(--bg);font-family:system-ui,"PingFang HK","Microsoft JhengHei",sans-serif}
button,input,select,textarea{font:inherit}button{cursor:pointer}button:disabled{opacity:.46;cursor:default}
button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
header{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:12px max(16px,calc((100% - 1420px)/2));background:white;border-bottom:1px solid var(--line)}
.logo{font-size:15px;font-weight:850;color:var(--blue);text-decoration:none}.spacer{flex:1}
.langswitch{display:flex;gap:3px;background:#edf2f9;border-radius:10px;padding:3px}
.langswitch button{border:0;background:none;color:var(--mut);padding:6px 9px;border-radius:7px;font-size:12px;font-weight:700}
.langswitch button.active{background:white;color:var(--blue)}
main{max-width:1460px;margin:auto;padding:20px;display:grid;gap:14px;grid-template-columns:minmax(0,1fr) 285px}
.studio-head{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}
.eyebrow{font-size:11px;font-weight:850;letter-spacing:.11em;text-transform:uppercase;color:var(--blue);margin:0 0 3px}
h1{margin:0;font-size:clamp(22px,4vw,34px);line-height:1.12}
#toolbar,.tools,.row{display:flex;gap:7px;flex-wrap:wrap}
.tbtn,.chip{border:1px solid var(--line);background:white;border-radius:9px;padding:8px 11px;color:var(--ink);font-size:13px;font-weight:700}
.tbtn.primary,#send{background:var(--blue);color:white;border-color:var(--blue)}
#stage,#inspector,#chat{min-width:0;border:1px solid var(--line);background:white;border-radius:15px}
#stage{overflow:hidden;display:flex;flex-direction:column}
.stage-head{padding:8px 10px;min-height:48px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#badge{color:var(--mut);font-size:12px;font-weight:650}
#view{position:relative;height:clamp(410px,56vh,720px);overflow:hidden;background:#e5edf8}
#view canvas{display:block;width:100%;height:100%;touch-action:none}
#hint{position:absolute;z-index:1;bottom:10px;left:10px;max-width:calc(100% - 20px);padding:5px 8px;border-radius:6px;background:#ffffffed;color:var(--mut);font-size:12px;pointer-events:none}
#inspector{padding:13px;max-height:calc(clamp(410px,56vh,720px) + 50px);overflow:auto}
#inspector h2,#inspector h3{font-size:14px;margin:0 0 9px}
#inspector h3{margin-top:13px}
#inspector p{color:var(--mut);font-size:13px;line-height:1.45;margin:8px 0}
#partList{display:grid;gap:4px;max-height:130px;overflow:auto}
.part{display:flex;justify-content:space-between;align-items:center;gap:6px;text-align:left;border:1px solid var(--line);border-radius:7px;background:white;color:var(--ink);padding:5px 8px;font-size:13px}
.part[aria-pressed=true]{color:var(--blue);border-color:var(--blue);background:#eff4ff}
.swatch{width:12px;height:12px;border-radius:50%;border:1px solid #8797ac;flex:none}
.addPart{display:flex;gap:5px;margin:8px 0}.addPart select{flex:1;min-width:0}
#inspector input:not([type=range]),#inspector select,#mode,#prompt{min-height:34px;min-width:0;border:1px solid var(--line);border-radius:7px;color:var(--ink);background:white;padding:5px 7px}
#editor{padding:10px 0;border-block:1px solid var(--line)}
#editor .axes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-bottom:8px}
#editor label,.plabel{display:block;color:var(--mut);font-size:12px;font-weight:650}
#editor input,#editor select,#params input{width:100%}
#editor .finish{display:grid;grid-template-columns:1fr 2fr;gap:7px;margin-bottom:9px}
#deletePart{color:#a62836}
#params .prow{margin:7px 0}
#params .plabel{display:flex;justify-content:space-between;gap:4px}
#params input[type=range]{accent-color:var(--blue)}
#chat{grid-column:1/-1;padding:12px;display:grid;gap:9px}
#composer,#examples{display:flex;gap:7px}
#examples{flex-wrap:wrap;align-items:center}
#examplesTitle{font-size:12px;font-weight:750;color:var(--mut)}
.chip{border-radius:999px;background:#f7f9fd;padding:5px 10px}
.chip:hover,.tbtn:hover:not(:disabled){border-color:var(--blue)}
#prompt{flex:1;padding:8px 10px;font-size:16px;min-height:40px}
#send{min-width:78px}
#msgs{display:grid;gap:3px;max-height:94px;overflow:auto;color:var(--mut);font-size:13px;line-height:1.4}
#msgs:empty{display:none}
.status{margin:0;overflow-wrap:anywhere}.status strong{color:var(--ink);font-size:12px}
#panel,#gate{position:fixed;inset:0;background:#14223c88;display:none;align-items:center;justify-content:center;z-index:20;padding:16px}
#gate{z-index:30;text-align:center}
#panel .box,#gate .box{background:white;border:1px solid var(--line);border-radius:15px;max-width:500px;width:100%;max-height:92dvh;overflow:auto;padding:20px}
#panel h2,#gate h2{margin:0 0 6px;font-size:21px}
#panel p,#gate p{color:var(--mut);font-size:14px;line-height:1.55}
#panel label{display:block;font-size:13px;font-weight:700;margin:10px 0 4px}
#panel input,#panel select,#panel textarea{width:100%;border:1px solid var(--line);border-radius:7px;padding:7px;font:inherit}
.row{margin-top:12px}
@media(max-width:760px){main{display:flex;flex-direction:column;padding:10px;gap:9px}header{padding:8px 10px}#view{height:clamp(290px,47vh,420px)}#chat{order:2}#inspector{order:3;max-height:none}#toolbar{width:100%}}
@media(max-width:420px){#composer{display:grid;grid-template-columns:1fr 1fr}#prompt{grid-column:1/-1}#send{width:100%}}
</style>
<script type="importmap">
{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}
<\/script>
</head>
<body>
<header>
  <a href="/" class="logo" id="logoA"></a>
  <div class="spacer"></div>
  <div class="langswitch" id="langswitch">
    <button type="button" data-lang="en">EN</button><button type="button" data-lang="zh-Hant">繁體</button><button type="button" data-lang="zh-Hans">簡體</button>
  </div>
</header>
<main>
  <div class="studio-head">
    <div><p class="eyebrow" id="eyebrow"></p><h1 id="headline"></h1></div>
    <div id="toolbar">
      <button class="tbtn" id="downloadBtn" type="button"></button>
      <button class="tbtn primary" id="submitBtn" type="button"></button>
    </div>
  </div>
  <section id="stage" aria-labelledby="badge">
    <div class="stage-head">
      <span id="badge"></span>
      <div class="tools">
        <button class="tbtn" id="undoBtn" type="button"></button>
        <button class="tbtn" id="redoBtn" type="button"></button>
        <button class="tbtn" id="fitBtn" type="button"></button>
        <button class="tbtn" id="reviewBtn" type="button"></button>
      </div>
    </div>
    <div id="view"><div id="hint"></div></div>
  </section>
  <aside id="inspector">
    <h2 id="partsTitle"></h2>
    <div id="partList"></div>
    <div class="addPart"><select id="shape"></select><button class="tbtn" id="addPart" type="button"></button></div>
    <div id="editor"></div>
    <div id="params"></div>
  </aside>
  <section id="chat">
    <form id="composer">
      <input id="prompt" autocomplete="off" maxlength="300" required>
      <select id="mode"></select>
      <button class="tbtn" id="send" type="submit"></button>
    </form>
    <div id="examples"><span id="examplesTitle"></span></div>
    <div id="msgs" role="log" aria-live="polite"></div>
  </section>
</main>
<div id="gate"><div class="box"><h2 id="gateTitle"></h2><p id="gateText"></p>
<label style="display:flex;gap:9px;align-items:flex-start;text-align:left;font-size:14px;line-height:1.55;margin:16px 0"><input type="checkbox" id="gateAgree" style="margin-top:3px;width:17px;height:17px;flex:none"><span id="gateAgreeText"></span></label>
<button id="gateLogin" class="tbtn primary" type="button"></button> <button id="gateSignup" class="tbtn" type="button"></button>
<p><button id="gateClose" class="tbtn" type="button"></button></p></div></div>
<div id="panel"><div class="box" id="panelBox"></div></div>
<script type="module">
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/*PURE-START*/
// ---- Scene spec: the only thing an LLM is ever allowed to output. ----
// { name, name_zh, category, parts: [{shape,size:[w,h,d],pos:[x,y,z],
//   rot:[deg,deg,deg], color:"#rrggbb", label?, labelColor?}] }
// Shapes are whitelisted primitives; no LLM code is ever evaluated.
const SHAPES = ["box","cylinder","sphere","cone","torus","plane","rounded_box","capsule","tube","lathe","extrude"];
const MATERIALS = ["matte","neon","glass","chrome","wood"];
const CATEGORIES = ["transport","food","street","culture","buildings","convenience"];
const MAX_PARTS = 60;
const clamp = (v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const num = (v,lo,hi,dflt)=>{ const n=Number(v); return Number.isFinite(n)?clamp(n,lo,hi):dflt; };
const vec = (v,lo,hi,dflt)=>[0,1,2].map(i=>num(Array.isArray(v)?v[i]:undefined,lo,hi,dflt[i]));
const COLOR_RE = /^#[0-9a-fA-F]{6}$/;

const PARAM_KEY_RE = /^[a-z][a-z0-9_]{0,31}$/;
const BIND_TARGETS = ["size.0","size.1","size.2","pos.0","pos.1","pos.2","rot.0","rot.1","rot.2","color"];
function validateParams(raw){
  const params = []; const seen = new Set();
  if(Array.isArray(raw)){
    for(const p of raw.slice(0,12)){
      if(!p || !PARAM_KEY_RE.test(String(p.key||"")) || seen.has(p.key)) continue;
      seen.add(p.key);
      if(p.type === "color"){
        params.push({ key:p.key, type:"color",
          label:String(p.label||p.key).slice(0,40), label_en:String(p.label_en||p.key).slice(0,40),
          value: COLOR_RE.test(p.value||"") ? p.value.toLowerCase() : "#cccccc" });
      } else {
        const min = num(p.min,-360,360,0), max = num(p.max,-360,360,1);
        const lo = Math.min(min,max), hi = Math.max(min,max) === lo ? lo+1 : Math.max(min,max);
        params.push({ key:p.key, type:"number",
          label:String(p.label||p.key).slice(0,40), label_en:String(p.label_en||p.key).slice(0,40),
          value: num(p.value,lo,hi,lo), min:lo, max:hi,
          step: num(p.step,0.001,50,(hi-lo)/100 || 0.01),
          unit: String(p.unit||"").slice(0,8) });
      }
    }
  }
  if(!seen.has("overall_scale"))
    params.push({ key:"overall_scale", type:"number", label:"整體大小", label_en:"Overall scale",
      value:1, min:0.4, max:2.5, step:0.05, unit:"x" });
  return params;
}
function validateParts(rawParts, params){
  const keys = new Set(params.map(p=>p.key));
  const parts = []; const ids = new Set();
  rawParts.forEach((p,i)=>{
    if(!p || !SHAPES.includes(p.shape)) throw new Error("shape not allowed: "+(p&&p.shape));
    let id = String(p.id||("part-"+(i+1))).toLowerCase().replace(/[^a-z0-9_-]/g,"-").slice(0,40) || ("part-"+(i+1));
    while(ids.has(id)) id = id+"-x";
    ids.add(id);
    const part = { id, name:String(p.name||id).slice(0,60), shape:p.shape,
      size: vec(p.size,0.02,6,[1,1,1]), pos: vec(p.pos,-5,5,[0,0.5,0]),
      rot: vec(p.rot,-360,360,[0,0,0]),
      color: COLOR_RE.test(p.color||"") ? p.color.toLowerCase() : "#cccccc" };
    if(MATERIALS.includes(p.material)) part.material = p.material;
    if(["tube","lathe","extrude"].includes(p.shape) && Array.isArray(p.profile)){
      const dimensions = p.shape==="tube" ? 3 : 2;
      const min = p.shape==="lathe" ? 0 : -1;
      const points = p.profile.slice(0,16).filter(point=>Array.isArray(point) && point.length===dimensions && point.every(Number.isFinite));
      if(points.length>=(p.shape==="extrude"?3:2))
        part.profile = points.map(point=>point.map(value=>clamp(value,min,1)));
    }
    if(Array.isArray(p.pivot)) part.pivot = vec(p.pivot,-5,5,part.pos);
    if(typeof p.label==="string" && p.label.trim()){
      part.label = p.label.trim().slice(0,24);
      part.labelColor = COLOR_RE.test(p.labelColor||"") ? p.labelColor.toLowerCase() : "#111111";
    }
    if(Array.isArray(p.bindings)){
      const bs = [];
      for(const b of p.bindings.slice(0,8)){
        if(!b || !BIND_TARGETS.includes(b.target) || !keys.has(b.param)) continue;
        bs.push({ target:b.target, param:b.param,
          scale:num(b.scale,-10,10,1), offset:num(b.offset,-360,360,0) });
      }
      if(bs.length) part.bindings = bs;
    }
    if(p.repeat && typeof p.repeat==="object"){
      const rep = { step: vec(p.repeat.step,-3,3,[0.2,0,0]) };
      if(keys.has(p.repeat.count_param)) rep.count_param = p.repeat.count_param;
      else rep.count = Math.round(num(p.repeat.count ?? 1,0,24,1));
      part.repeat = rep;
    }
    parts.push(part);
  });
  return parts;
}
function validateSpec(raw){
  if(!raw || typeof raw!=="object" || !Array.isArray(raw.parts) || !raw.parts.length)
    return { ok:false, error:"spec.parts must be a non-empty array" };
  if(raw.parts.length > MAX_PARTS) return { ok:false, error:"too many parts (max "+MAX_PARTS+")" };
  const parameters = validateParams(raw.parameters);
  let parts;
  try{ parts = validateParts(raw.parts, parameters); }
  catch(e){ return { ok:false, error:e.message }; }
  return { ok:true, spec:{ version:2,
    name: String(raw.name||"Vibe asset").trim().slice(0,120) || "Vibe asset",
    name_zh: String(raw.name_zh||raw.name||"自製資產").trim().slice(0,120),
    category: CATEGORIES.includes(raw.category) ? raw.category : "street",
    parameters, parts }};
}
// Resolve parameters/bindings/repeat into concrete parts. Pure data in,
// pure data out: no expression language, nothing is ever evaluated.
function resolveSpec(spec){
  const params = {};
  (spec.parameters||[]).forEach(p=>{ params[p.key]=p; });
  const out = [];
  for(const p of spec.parts){
    let count = 1;
    if(p.repeat){
      count = p.repeat.count_param && params[p.repeat.count_param]
        ? Math.round(Number(params[p.repeat.count_param].value ?? 1))
        : Math.round(p.repeat.count ?? 1);
      count = clamp(count,0,24);
    }
    for(let i=0;i<count && out.length<160;i++){
      const c = JSON.parse(JSON.stringify(p));
      c.sourceId = p.id;
      delete c.bindings; delete c.repeat;
      for(const b of (p.bindings||[])){
        const par = params[b.param]; if(!par) continue;
        if(b.target==="color"){ if(par.type==="color") c.color = par.value; continue; }
        const seg = b.target.split(".");
        const v = Number(par.value)*b.scale + b.offset;
        if(seg[0]==="size") c.size[Number(seg[1])] = clamp(v,0.02,6);
        else if(seg[0]==="pos") c.pos[Number(seg[1])] = clamp(v,-5,5);
        else if(seg[0]==="rot") c.rot[Number(seg[1])] = clamp(v,-360,360);
      }
      if(p.repeat && i>0){
        c.pos = c.pos.map((v,j)=>clamp(v + p.repeat.step[j]*i,-5,5));
        if(c.pivot) c.pivot = c.pivot.map((v,j)=>clamp(v + p.repeat.step[j]*i,-5,5));
        c.id = p.id+"-"+(i+1);
      }
      out.push(c);
    }
  }
  return out;
}

const COLORS = [
  [["紅","红","red"],"#d92323"],[["藍","蓝","blue"],"#2563eb"],[["綠","绿","green"],"#1a9e4b"],
  [["黃","黄","yellow"],"#f5c518"],[["橙","orange"],"#f97316"],[["粉紅","粉红","pink"],"#f472b6"],
  [["紫","purple"],"#8b5cf6"],[["黑","black"],"#222222"],[["白","white"],"#f8fafc"],
  [["啡","棕","brown"],"#8b5a2b"],[["金","gold"],"#d4a017"],[["銀","银","silver"],"#c0c6ce"],
  [["灰","grey","gray"],"#8a94a6"],[["青","teal","cyan"],"#14b8a6"],
];
function findColor(text){
  const t = text.toLowerCase();
  for(const [keys,hex] of COLORS) if(keys.some(k=>t.includes(k))) return hex;
  return null;
}
const P = (shape,size,pos,color,extra)=>Object.assign({shape,size,pos,rot:[0,0,0],color},extra||{});

// Local template generator: keyword templates in Cantonese/Chinese/English.
// Produces the exact same spec shape the deployed LLM endpoint must return,
// so the page works with no AI backend at all.
function localGenerate(prompt){
  const t = String(prompt||"").toLowerCase();
  const has = (...ks)=>ks.some(k=>t.includes(k));
  const col = findColor(t);
  const quoted = (String(prompt).match(/[「『"“]([^」』"”]{1,24})[」』"”]/)||[])[1];

  if(has("霓虹招牌","neon shop sign","neon sign")){
    const accent=col||"#fa418c";
    return {name:"Neon shop sign",name_zh:"霓虹招牌",category:"street",parts:[
      P("rounded_box",[2.6,1.2,0.22],[0,1.58,0],"#20183d",{id:"sign",label:quoted||"香港",labelColor:accent}),
      P("capsule",[2.72,0.09,0.10],[0,2.16,0.13],accent,{id:"top-neon",material:"neon"}),
      P("capsule",[2.72,0.09,0.10],[0,1,0.13],accent,{id:"bottom-neon",material:"neon"}),
      P("tube",[0.16,0.62,0.16],[-1.24,1.58,0.13],"#50e3f3",{id:"left-neon",material:"neon"}),
      P("tube",[0.16,0.62,0.16],[1.24,1.58,0.13],"#50e3f3",{id:"right-neon",material:"neon"}),
      P("rounded_box",[0.18,1.05,0.16],[0,0.55,-0.1],"#abb9c9",{id:"post",material:"chrome"}),
      P("extrude",[1.35,0.14,0.52],[0,0.07,-0.1],"#83583c",{id:"base",material:"wood"})
    ]};
  }

  if(has("小巴牌","小巴站牌","minibus sign","minibus stop")){
    const main = col || "#d92323";
    return { name:"Minibus stop sign", name_zh:"小巴站牌", category:"transport", parts:[
      P("cylinder",[0.09,2.6,0.09],[0,1.3,0],"#8a94a6"),
      P("box",[1.5,1.0,0.07],[0,2.35,0],"#f8fafc",{label:quoted||"旺角",labelColor:main}),
      P("box",[1.58,0.09,0.09],[0,2.89,0],main), P("box",[1.58,0.09,0.09],[0,1.81,0],main),
      P("box",[0.09,1.17,0.09],[-0.79,2.35,0],main), P("box",[0.09,1.17,0.09],[0.79,2.35,0],main),
      P("cylinder",[0.55,0.12,0.55],[0,0.06,0],"#475569"),
    ]};
  }
  if(has("雞蛋仔","鸡蛋仔","eggette","egg waffle")){
    const canopy = col || "#d92323";
    const parts = [
      P("box",[2.2,1.1,1.1],[0,0.85,0],"#e8e2d4"),
      P("box",[2.3,0.1,1.2],[0,1.45,0],"#8a94a6"),
      P("box",[2.5,0.09,1.5],[0,2.35,0],canopy,{rot:[0,0,0]}),
      P("cylinder",[0.06,0.95,0.06],[-1.05,1.9,0.55],"#8a94a6"),
      P("cylinder",[0.06,0.95,0.06],[1.05,1.9,0.55],"#8a94a6"),
      P("cylinder",[0.06,0.95,0.06],[-1.05,1.9,-0.55],"#8a94a6"),
      P("cylinder",[0.06,0.95,0.06],[1.05,1.9,-0.55],"#8a94a6"),
      P("box",[1.7,0.5,0.06],[0,2.0,0.62],"#f8fafc",{label:quoted||"雞蛋仔",labelColor:canopy}),
      P("cylinder",[0.34,0.1,0.34],[-0.8,0.17,0.45],"#222222",{rot:[90,0,0]}),
      P("cylinder",[0.34,0.1,0.34],[0.8,0.17,0.45],"#222222",{rot:[90,0,0]}),
      P("box",[0.9,0.55,0.06],[0,1.72,0.28],"#f5c518"),
    ];
    for(let r=0;r<3;r++) for(let c=0;c<5;c++)
      parts.push(P("sphere",[0.17,0.17,0.17],[-0.36+c*0.18,1.58+r*0.17,0.34],"#e0a458"));
    return { name:"Eggette stall", name_zh:"雞蛋仔檔", category:"food", parts };
  }
  if(has("維他奶","维他奶","vitasoy","豆奶","soya milk","soy milk")){
    const band = col || "#d92323";
    return { name:"Vitasoy bottle", name_zh:"維他奶", category:"convenience", parts:[
      P("cylinder",[0.85,1.7,0.85],[0,0.85,0],"#f3ead8"),
      P("cylinder",[0.5,0.35,0.5],[0,1.87,0],"#f3ead8"),
      P("cylinder",[0.34,0.22,0.34],[0,2.14,0],band),
      P("cylinder",[0.88,0.62,0.88],[0,0.95,0],"#f8fafc"),
      P("plane",[0.72,0.5,0.02],[0,0.95,0.45],"#f8fafc",{label:quoted||"維他奶",labelColor:band}),
      P("cylinder",[0.07,0.9,0.07],[0.22,2.35,0],"#f472b6",{rot:[0,0,-18]}),
    ]};
  }
  if(has("雪糕筒","雪糕桶","交通筒","traffic cone","road cone")){
    const main = col || "#f97316";
    return { name:"Traffic cone", name_zh:"雪糕筒", category:"street", parts:[
      P("box",[1.15,0.1,1.15],[0,0.05,0],main),
      P("cone",[0.85,1.5,0.85],[0,0.85,0],main),
      P("cylinder",[0.52,0.34,0.52],[0,0.92,0],"#f8fafc"),
      P("cylinder",[0.3,0.26,0.3],[0,1.32,0],"#f8fafc"),
    ]};
  }
  if(has("的士","taxi")){
    const main = col || "#d92323";
    return { name:"Hong Kong taxi", name_zh:"的士", category:"transport", parts:[
      P("box",[2.6,0.62,1.25],[0,0.62,0],main),
      P("box",[1.5,0.58,1.15],[-0.1,1.2,0],"#c0c6ce"),
      P("box",[1.54,0.4,1.19],[-0.1,1.22,0],"#334155"),
      P("box",[0.55,0.22,0.3],[-0.1,1.62,0],"#f8fafc",{label:quoted||"的士",labelColor:main}),
      ...[[-0.85,0.62],[0.85,0.62],[-0.85,-0.62],[0.85,-0.62]].map(([x,z])=>
        P("cylinder",[0.42,0.18,0.42],[x,0.21,z],"#222222",{rot:[90,0,0]})),
    ]};
  }
  if(has("燈籠","灯笼","lantern")){
    const main = col || "#d92323";
    return { name:"Lantern", name_zh:"燈籠", category:"culture", parts:[
      P("cylinder",[0.05,0.7,0.05],[0,2.5,0],"#8b5a2b"),
      P("cylinder",[0.5,0.16,0.5],[0,2.12,0],"#d4a017"),
      P("sphere",[1.35,1.15,1.35],[0,1.45,0],main),
      P("plane",[0.62,0.62,0.02],[0,1.45,0.68],main,{label:quoted||"福",labelColor:"#f5c518"}),
      P("cylinder",[0.5,0.16,0.5],[0,0.8,0],"#d4a017"),
      P("cone",[0.3,0.62,0.3],[0,0.42,0],"#f5c518",{rot:[180,0,0]}),
    ]};
  }
  if(has("麻雀","麻将","mahjong")){
    const main = col || "#1a9e4b";
    return { name:"Mahjong tile", name_zh:"麻雀牌", category:"culture", parts:[
      P("box",[1.1,1.5,0.55],[0,0.75,0],"#f8fafc",{label:quoted||"發",labelColor:main}),
      P("box",[1.14,1.54,0.2],[0,0.75,-0.32],"#c9a86a"),
    ]};
  }
  if(has("奶茶","milk tea")){
    const main = col || "#8b5a2b";
    return { name:"Milk tea cup", name_zh:"奶茶杯", category:"food", parts:[
      P("cylinder",[0.95,0.85,0.95],[0,0.48,0],"#f8fafc"),
      P("cylinder",[0.86,0.06,0.86],[0,0.88,0],main),
      P("torus",[0.52,0.13,0.13],[0.58,0.5,0],"#f8fafc"),
      P("cylinder",[1.35,0.07,1.35],[0,0.04,0],"#e2e8f0"),
      P("plane",[0.6,0.4,0.02],[0,0.48,0.49],"#f8fafc",{label:quoted||"奶茶",labelColor:main}),
    ]};
  }
  if(has("魚蛋","鱼蛋","fish ball","fishball")){
    const main = col || "#f5c518";
    const parts = [P("cylinder",[0.04,2.0,0.04],[0,1.0,0],"#c9a86a"),
      P("cylinder",[0.8,0.7,0.8],[0,0.35,0],"#f8fafc")];
    for(let i=0;i<4;i++) parts.push(P("sphere",[0.42,0.42,0.42],[0,0.85+i*0.4,0],main));
    return { name:"Curry fish balls", name_zh:"咖喱魚蛋", category:"food", parts };
  }
  if(has("八達通","八达通","octopus card")){
    const main = col || "#f97316";
    return { name:"Octopus card", name_zh:"八達通", category:"convenience", parts:[
      P("box",[1.7,1.05,0.06],[0,0.85,0],main,{label:quoted||"八達通",labelColor:"#ffffff"}),
      P("box",[1.7,0.22,0.07],[0,1.42,0],"#222222"),
    ]};
  }
  if(has("巴士","bus","電車","电车","tram")){
    const tram = has("電車","电车","tram");
    const main = col || (tram ? "#1a9e4b" : "#f5c518");
    const parts = [
      P("box",[3.0,1.9,1.3],[0,1.35,0],main),
      P("box",[3.04,0.5,1.34],[0,1.95,0],"#334155"),
      P("box",[3.04,0.5,1.34],[0,1.15,0],"#334155"),
      P("plane",[1.4,0.42,0.02],[0,2.52,0.66],"#222222",{label:quoted||(tram?"電車":"巴士"),labelColor:"#f5c518"}),
      ...[[-1.0,0.66],[1.0,0.66],[-1.0,-0.66],[1.0,-0.66]].map(([x,z])=>
        P("cylinder",[0.5,0.16,0.5],[x,0.25,z],"#222222",{rot:[90,0,0]})),
    ];
    if(tram) parts.push(P("cylinder",[0.05,0.8,0.05],[0,2.7,0],"#475569",{rot:[0,0,24]}));
    return { name: tram?"Tram":"Double-decker bus", name_zh: tram?"電車":"雙層巴士",
             category:"transport", parts };
  }

  if(has("寶箱","宝箱","treasure chest","treasure","chest")){
    const body = col || "#8b5a2b";
    return { name:"Treasure chest", name_zh:"寶箱", category:"culture",
      parameters:[
        {key:"width",label:"闊度",label_en:"Width",value:1.6,min:0.8,max:2.6,step:0.05,unit:"m"},
        {key:"lid_angle",label:"蓋打開角度",label_en:"Lid angle",value:35,min:0,max:115,step:1,unit:"°"},
        {key:"coin_count",label:"金幣數量",label_en:"Coins",value:7,min:0,max:16,step:1,unit:""},
        {key:"body_color",type:"color",label:"箱身顏色",label_en:"Body colour",value:body},
      ],
      parts:[
        P("box",[1.6,0.85,0.95],[0,0.45,0],body,{id:"body",name:"箱身 body",
          bindings:[{target:"size.0",param:"width"},{target:"color",param:"body_color"}]}),
        P("box",[1.66,0.1,1.0],[0,0.9,0],"#6b4423",{id:"rim",name:"箱口 rim",
          bindings:[{target:"size.0",param:"width",scale:1.04}]}),
        P("box",[1.6,0.16,0.98],[0,1.0,0],body,{id:"lid",name:"蓋 lid",pivot:[0,0.95,-0.49],
          bindings:[{target:"size.0",param:"width"},{target:"color",param:"body_color"},
                    {target:"rot.0",param:"lid_angle",scale:-1}]}),
        P("cylinder",[0.62,1.6,0.62],[0,1.08,-0.1],body,{id:"lid-top",name:"蓋頂 lid top",
          pivot:[0,0.95,-0.49],rot:[0,0,90],
          bindings:[{target:"size.1",param:"width"},{target:"color",param:"body_color"},
                    {target:"rot.0",param:"lid_angle",scale:-1}]}),
        P("box",[0.18,0.9,1.0],[-0.55,0.45,0],"#475569",{id:"band-left",name:"左鐵帶 band"}),
        P("box",[0.18,0.9,1.0],[0.55,0.45,0],"#475569",{id:"band-right",name:"右鐵帶 band"}),
        P("box",[0.3,0.38,0.1],[0,0.78,0.5],"#d4a017",{id:"lock",name:"鎖 lock",
          label:quoted||"寶",labelColor:"#6b4423"}),
        P("sphere",[0.34,0.16,0.34],[-0.48,0.92,0.12],"#f5c518",{id:"coin",name:"金幣 coin",
          repeat:{count_param:"coin_count",step:[0.16,0.015,-0.05]}}),
        P("sphere",[0.3,0.3,0.3],[0.42,0.95,-0.15],"#14b8a6",{id:"gem",name:"寶石 gem"}),
      ]};
  }
  // Generic fallback: a labelled object built from the prompt's colour/shape words.
  const main = col || "#2563eb";
  const shape = has("波","球","ball","sphere") ? "sphere"
    : has("筒","柱","cylinder","tube") ? "cylinder"
    : has("錐","锥","cone") ? "cone"
    : has("圈","環","环","ring","torus","donut") ? "torus" : "box";
  const label = quoted || String(prompt||"").trim().slice(0,8);
  return { name:"Vibe asset", name_zh: label || "自製資產", category:"street", parts:[
    P(shape,[1.4,1.4,1.4],[0,0.95,0],main),
    P("plane",[1.1,0.55,0.02],[0,0.95,0.72],"#f8fafc",{label,labelColor:main}),
    P("cylinder",[1.5,0.14,1.5],[0,0.07,0],"#475569"),
  ]};
}


// Parameter diff from chat: "蓋打開多啲" / "lid_angle 60" / "金幣 12 個".
function applyParamEdit(spec, prompt){
  if(!spec || !Array.isArray(spec.parameters)) return null;
  const t = String(prompt||"").toLowerCase();
  const numMatch = t.match(/-?(?:\\d+\\.?\\d*|\\.\\d+)/);
  const synonyms = { lid_angle:["蓋","盖","lid","打開","打开","開蓋","开盖"],
    coin_count:["金幣","金币","coin"], width:["闊度","宽度","width"],
    overall_scale:["整體","整体","overall"] };
  const changes = [];
  for(const par of spec.parameters){
    if(par.type!=="number") continue;
    const words = [par.key, par.label, par.label_en.toLowerCase()].concat(synonyms[par.key]||[]);
    if(!words.some(w=>w && t.includes(String(w).toLowerCase()))) continue;
    let value = null;
    if(numMatch) value = Number(numMatch[0]);
    else if(par.key==="lid_angle" && /合埋|合上|關|关|close/.test(t)) value = 0;
    else if(par.key==="lid_angle" && /全開|全开|fully/.test(t)) value = par.max;
    else if(/多啲|多些|大啲|大些|開多|开多|more|bigger|open/.test(t)) value = par.value + (par.max-par.min)*0.2;
    else if(/少啲|少些|細啲|细啲|小啲|less|smaller|close/.test(t)) value = par.value - (par.max-par.min)*0.2;
    if(value===null) continue;
    changes.push({ param:par.key, value });
    break;
  }
  if(!changes.length) return null;
  const next=structuredClone(spec);
  for(const change of changes){
    const par=next.parameters.find(p=>p.key===change.param);
    par.value=clamp(change.value,par.min,par.max);
  }
  return {spec:next,note:"param:"+changes.map(c=>c.param).join(",")};
}
// Follow-up edits applied to the current spec (colour / scale / base / label).
// Returns {spec, note} or null when the message is not an edit.
function applyEdit(spec, prompt){
  const t = String(prompt||"").toLowerCase();
  const has = (...ks)=>ks.some(k=>t.includes(k));
  const pe = applyParamEdit(spec, prompt);
  if(pe) return pe;
  const next = JSON.parse(JSON.stringify(spec));
  const quoted = (String(prompt).match(/[「『"“]([^」』"”]{1,24})[」』"”]/)||[])[1];

  if(has("底座","底盤","底盘","base","stand") && has("加","加個","加个","add","要")){
    if(next.parts.some(p=>p.label==="__base__")) return { spec:next, note:"base-exists" };
    const minY = Math.min(...next.parts.map(p=>p.pos[1]-p.size[1]/2));
    const span = Math.max(...next.parts.map(p=>Math.abs(p.pos[0])+p.size[0]/2), 0.7);
    next.parts.forEach(p=>{ p.pos[1] += 0.16 - Math.min(minY,0); });
    next.parts.push(P("cylinder",[span*2.1,0.16,span*2.1],[0,0.08,0],"#475569",{label:"__base__",labelColor:"#475569"}));
    return { spec:next, note:"base-added" };
  }
  if(quoted && has("字","名","label","text","寫","写")){
    let changed = false;
    next.parts.forEach(p=>{ if(p.label && p.label!=="__base__"){ p.label=quoted; changed=true; } });
    if(changed){ next.name_zh = quoted; return { spec:next, note:"label-changed" }; }
  }
  const scaleAll = f=>next.parts.forEach(p=>{
    p.size = p.size.map(v=>v*f); p.pos = [p.pos[0]*f, p.pos[1]*f, p.pos[2]*f];
  });
  if(has("大啲","大些","大一点","大一點","bigger","larger","放大")){
    const par=(next.parameters||[]).find(p=>p.key==="overall_scale");
    if(par){ par.value=Math.min(par.max,par.value*1.25); return { spec:next, note:"scaled-up" }; }
    scaleAll(1.25); return { spec:next, note:"scaled-up" }; }
  if(has("細啲","细啲","小啲","小些","小一点","小一點","smaller","縮小","缩小")){
    const par=(next.parameters||[]).find(p=>p.key==="overall_scale");
    if(par){ par.value=Math.max(par.min,par.value*0.8); return { spec:next, note:"scaled-down" }; }
    scaleAll(0.8); return { spec:next, note:"scaled-down" }; }
  if(has("高啲","高些","高一点","taller")){
    next.parts.forEach(p=>{ p.size[1]*=1.3; p.pos[1]*=1.3; });
    return { spec:next, note:"taller" };
  }
  if(has("闊啲","阔啲","寬啲","宽啲","闊些","wider")){
    next.parts.forEach(p=>{ p.size[0]*=1.3; p.pos[0]*=1.3; });
    return { spec:next, note:"wider" };
  }
  const col = findColor(t);
  if(col && has("轉","转","改","換","换","變","变","make it","change","colour","color","色")){
    // Recolour the dominant colour (most total volume, ignoring greys/whites).
    const vol = {};
    next.parts.forEach(p=>{ vol[p.color]=(vol[p.color]||0)+p.size[0]*p.size[1]*p.size[2]; });
    const neutral = new Set(["#f8fafc","#8a94a6","#475569","#222222","#c0c6ce","#e2e8f0","#334155"]);
    const dominant = Object.entries(vol).filter(([c])=>!neutral.has(c))
      .sort((a,b)=>b[1]-a[1])[0]?.[0]
      || Object.entries(vol).sort((a,b)=>b[1]-a[1])[0][0];
    next.parts.forEach(p=>{
      if(p.color===dominant) p.color = col;
      if(p.labelColor===dominant) p.labelColor = col;
    });
    return { spec:next, note:"recoloured" };
  }
  return null;
}
/*PURE-END*/

const VIBE_API = "/api/v1/vibe";
const SUBMIT_API = "/api/v1/submissions";

const I18N = {
  en:{
    logoA:"Hong Kong ",placeholder:"e.g. a red minibus sign saying Mong Kok",send:"Generate",
    examples:["Red minibus sign","Neon shop sign","Treasure chest","Eggette stall","Vitasoy bottle","Green tram"],
    download:"Download GLB",hint:"Drag to orbit · Scroll or pinch to zoom · Tap to select",
    badgeLocal:"AI is unavailable. A local template was used.",
    panelTitle:"Submit to Catalog",panelNote:"Your model, preview and parametric design will be public if approved.",
    fName:"English name",fTitleZh:"Chinese name",fCategory:"Category",fDesc:"Description",fAuthor:"Author",fLicence:"Licence",
    confirm:"Send for review",close:"Close",descDefault:"Made in the Hong Kong 3D studio.",
    invalid:"Name, Chinese name and author are required.",submitting:"Submitting…",submitted:"Submitted for review",failed:"Submission failed",
    categories:{transport:"Transport",food:"Food",street:"Street",culture:"Culture",buildings:"Buildings",convenience:"Convenience store"}
  },
  "zh-Hant":{
    logoA:"香港",placeholder:"例如：紅色小巴牌，寫住「旺角」",send:"生成",
    examples:["紅色小巴牌","霓虹招牌","寶箱","雞蛋仔檔","維他奶","綠色電車"],
    download:"下載 GLB",hint:"拖動旋轉 · 滾動或捏合縮放 · 點擊選擇",
    badgeLocal:"暫時無法使用 AI，已套用本地模板。",
    panelTitle:"提交到目錄",panelNote:"模型、預覽圖及參數化設計通過審核後將會公開。",
    fName:"英文名稱",fTitleZh:"中文名稱",fCategory:"分類",fDesc:"描述",fAuthor:"作者",fLicence:"授權",
    confirm:"提交審核",close:"關閉",descDefault:"於香港 3D 工作室製作。",
    invalid:"請填寫英文名稱、中文名稱和作者。",submitting:"提交中…",submitted:"已提交審核",failed:"提交失敗",
    categories:{transport:"交通",food:"食物",street:"街道",culture:"文化",buildings:"建築",convenience:"便利店"}
  },
  "zh-Hans":{
    logoA:"香港",placeholder:"例如：红色小巴牌，写着「旺角」",send:"生成",
    examples:["红色小巴牌","霓虹招牌","宝箱","鸡蛋仔摊","维他奶","绿色电车"],
    download:"下载 GLB",hint:"拖动旋转 · 滚动或捏合缩放 · 点击选择",
    badgeLocal:"暂时无法使用 AI，已应用本地模板。",
    panelTitle:"提交到目录",panelNote:"模型、预览图及参数化设计通过审核后将会公开。",
    fName:"英文名称",fTitleZh:"中文名称",fCategory:"分类",fDesc:"描述",fAuthor:"作者",fLicence:"授权",
    confirm:"提交审核",close:"关闭",descDefault:"在香港 3D 工作室制作。",
    invalid:"请填写英文名称、中文名称和作者。",submitting:"提交中…",submitted:"已提交审核",failed:"提交失败",
    categories:{transport:"交通",food:"食物",street:"街道",culture:"文化",buildings:"建筑",convenience:"便利店"}
  }
};
const LICENCES = ["CC0","CC BY 4.0","CC BY-SA 4.0","CC BY-NC 4.0","own scan, check before commercial use","other, check before commercial use"];
let lang = "zh-Hant";
try{ const s = localStorage.getItem("hk3d-lang"); if(I18N[s]) lang = s; }catch(e){}
const requestedLang = new URLSearchParams(location.search).get("lang");
if(Object.hasOwn(I18N,requestedLang)) lang = requestedLang;
const t = ()=>I18N[lang];
const $ = id=>document.getElementById(id);
const esc = s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// ---- Three.js scene ----
const view = $("view");
const renderer = new THREE.WebGLRenderer({ antialias:true, preserveDrawingBuffer:true });
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.shadowMap.enabled = true;
view.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color("#e5edf8");
const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment();
scene.environment = pmrem.fromScene(room,0.04).texture;
room.dispose(); pmrem.dispose();
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
camera.position.set(4.2, 3.0, 5.2);
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0,1.1,0); controls.enableDamping = true;
scene.add(new THREE.HemisphereLight(0xffffff, 0x94a3b8, 1.15));
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(4,7,4); scene.add(sun);
const grid = new THREE.GridHelper(24,48,0x91a9c5,0xb3c5db);
scene.add(grid);
let modelGroup = null;
let outline = null;

function labelTexture(part){
  const c = document.createElement("canvas"); c.width = 512; c.height = 320;
  const g = c.getContext("2d");
  g.fillStyle = part.color; g.fillRect(0,0,512,320);
  g.fillStyle = part.labelColor || "#111111";
  g.textAlign = "center"; g.textBaseline = "middle";
  let size = 190;
  g.font = "700 "+size+"px 'PingFang HK','PingFang TC','Microsoft JhengHei',sans-serif";
  while(g.measureText(part.label).width > 470 && size > 30){
    size -= 10; g.font = "700 "+size+"px 'PingFang HK','PingFang TC','Microsoft JhengHei',sans-serif";
  }
  g.fillText(part.label, 256, 168);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}
function buildGeometry(part){
  const [w,h,d] = part.size;
  let geo;
  switch(part.shape){
    case "rounded_box": return new RoundedBoxGeometry(w,h,d,3,Math.min(w,h,d)*0.16);
    case "box": return new THREE.BoxGeometry(w,h,d);
    case "plane": return new THREE.PlaneGeometry(w,h);
    case "cylinder": return new THREE.CylinderGeometry(w/2,w/2,h,36).scale(1,1,d/w);
    case "sphere": return new THREE.SphereGeometry(w/2,36,24).scale(1,h/w,d/w);
    case "cone": return new THREE.ConeGeometry(w/2,h,36).scale(1,1,d/w);
    case "torus": geo = new THREE.TorusGeometry(0.35,0.15,16,40); break;
    case "capsule": geo = new THREE.CapsuleGeometry(0.25,Math.max(0.01,h/w-0.5),8,24); break;
    case "tube": {
      const profile = (part.profile || [[-0.8,-0.6,0],[-0.6,0.5,0],[0.5,0.6,0],[0.8,-0.6,0]])
        .filter((point,i,points)=>!i || point.some((value,j)=>value!==points[i-1][j]));
      const points = profile.length>1 ? profile : [[-1,0,0],[1,0,0]];
      const path = new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
      geo = new THREE.TubeGeometry(path,32,0.12,10,false); break;
    }
    case "lathe":
      geo = new THREE.LatheGeometry((part.profile || [[0,0],[0.55,0],[0.75,0.15],[0.55,0.55],[0.85,1],[0.65,1],[0.42,0.45],[0,0.15]])
        .map(p=>new THREE.Vector2(...p)),32); break;
    case "extrude": {
      const shape = new THREE.Shape((part.profile || [[-0.9,-0.8],[0.9,-0.8],[0.9,0.2],[0,0.95],[-0.9,0.2]])
        .map(p=>new THREE.Vector2(...p)));
      geo = new THREE.ExtrudeGeometry(shape,{depth:0.3,bevelEnabled:false,steps:1}); break;
    }
  }
  geo.center();
  const bounds = geo.boundingBox.getSize(new THREE.Vector3());
  return geo.scale(w/(bounds.x||1),h/(bounds.y||1),d/(bounds.z||1));
}
function woodTexture(color){
  const c = document.createElement("canvas"); c.width=128; c.height=128;
  const g = c.getContext("2d");
  g.fillStyle=color; g.fillRect(0,0,128,128);
  for(let i=0;i<45;i++){
    const x=i*131%128;
    g.strokeStyle=i%3?"rgba(30,12,2,.18)":"rgba(255,219,174,.15)";
    g.beginPath(); g.moveTo(x,-6); g.bezierCurveTo(x-9,35,x+10,85,x-3,134); g.stroke();
  }
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace=THREE.SRGBColorSpace;
  return texture;
}
function buildMesh(part){
  const settings = {
    matte:{roughness:0.78,metalness:0},
    neon:{roughness:0.36,metalness:0,emissive:part.color,emissiveIntensity:1.15},
    glass:{roughness:0.15,metalness:0,transparent:true,opacity:0.36,depthWrite:false},
    chrome:{roughness:0.19,metalness:0.95},
    wood:{roughness:0.85,metalness:0}
  }[part.material||"matte"];
  const map = part.material==="wood" ? woodTexture(part.color) : null;
  const mat = new THREE.MeshStandardMaterial({ ...settings,color:map?"#ffffff":part.color,map,
    side:part.shape==="plane"?THREE.DoubleSide:THREE.FrontSide });
  const mesh = new THREE.Mesh(buildGeometry(part), mat);
  mesh.userData.partId = part.sourceId;
  if(part.label && part.label!=="__base__"){
    const [w,h,d] = part.size;
    const tex = labelTexture(part);
    const decal = new THREE.Mesh(new THREE.PlaneGeometry(w*0.92,h*0.9),
      new THREE.MeshStandardMaterial({ ...settings,map:tex,side:THREE.DoubleSide,
        ...(part.material==="neon"?{emissive:"#ffffff",emissiveMap:tex}:{}) }));
    decal.position.z = part.shape==="plane" ? 0.002 : d/2+0.002;
    mesh.add(decal);
  }
  mesh.position.set(...part.pos);
  mesh.rotation.set(...part.rot.map(v=>v*Math.PI/180));
  mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.name = part.id || part.shape;
  if(part.pivot){
    const g = new THREE.Group();
    g.name = (part.id||"part")+"-pivot";
    g.position.set(...part.pivot);
    mesh.position.set(part.pos[0]-part.pivot[0], part.pos[1]-part.pivot[1], part.pos[2]-part.pivot[2]);
    mesh.rotation.set(0,0,0);
    g.rotation.set(...part.rot.map(v=>v*Math.PI/180));
    g.add(mesh);
    return g;
  }
  return mesh;
}
function renderSpec(spec, opts){
  if(modelGroup){
    scene.remove(modelGroup);
    modelGroup.traverse(o=>{
      o.geometry?.dispose();
      if(o.material){
        o.material.map?.dispose();
        if(o.material.emissiveMap!==o.material.map) o.material.emissiveMap?.dispose();
        o.material.dispose();
      }
    });
  }
  modelGroup = new THREE.Group();
  modelGroup.name = spec.name;
  resolveSpec(spec).forEach(p=>modelGroup.add(buildMesh(p)));
  const scalePar = (spec.parameters||[]).find(p=>p.key==="overall_scale");
  if(scalePar) modelGroup.scale.setScalar(scalePar.value);
  scene.add(modelGroup);
  if(!opts?.preserveCamera) fitView();
  updateOutline();
}

function fitCamera(targetCamera, direction, aspect){
  const box = new THREE.Box3().setFromObject(modelGroup);
  const centre = box.getCenter(new THREE.Vector3());
  const radius = Math.max(0.1,box.getSize(new THREE.Vector3()).length()/2);
  const v = THREE.MathUtils.degToRad(targetCamera.fov/2);
  const half = Math.min(v,Math.atan(Math.tan(v)*aspect));
  targetCamera.position.copy(centre).addScaledVector(direction.normalize(),radius/Math.sin(half)*1.12);
  targetCamera.lookAt(centre);
  return centre;
}
function fitView(){
  controls.target.copy(fitCamera(camera,new THREE.Vector3(0.65,0.4,1),camera.aspect));
  controls.update();
}
function updateOutline(){
  if(outline){
    scene.remove(outline); outline.geometry.dispose(); outline.material.dispose(); outline=null;
  }
  if(!selectedId) return;
  const box = new THREE.Box3();
  modelGroup.traverse(obj=>{if(obj.userData.partId===selectedId) box.expandByObject(obj);});
  if(box.isEmpty()) return;
  outline=new THREE.Box3Helper(box,0x174dde);
  outline.material.depthTest=false; outline.renderOrder=10; scene.add(outline);
}
const raycaster = new THREE.Raycaster();
let down;
renderer.domElement.addEventListener("pointerdown",e=>{down=[e.clientX,e.clientY];});
renderer.domElement.addEventListener("pointercancel",()=>{down=null;});
renderer.domElement.addEventListener("pointerup",e=>{
  if(!down || Math.hypot(e.clientX-down[0],e.clientY-down[1])>5 || e.button!==0 || busy){down=null;return;}
  down=null;
  const rect = renderer.domElement.getBoundingClientRect();
  raycaster.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera);
  let object=raycaster.intersectObject(modelGroup,true)[0]?.object;
  while(object && !object.userData.partId) object=object.parent;
  selectPart(object?.userData.partId || null);
});
function resize(){
  const w=view.clientWidth||1,h=view.clientHeight||1;
  renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(view); resize();
renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});

function captureViews(){
  const side=400;
  const sheet=document.createElement("canvas"); sheet.width=2*side; sheet.height=side;
  const ctx=sheet.getContext("2d");
  const still=new THREE.PerspectiveCamera(42,1,0.1,150);
  const ratio=renderer.getPixelRatio();
  if(outline) outline.visible=false;
  try{
    renderer.setPixelRatio(1);renderer.setSize(side,side,false);
    [[0,0,1],[0.65,0.4,1]].forEach((dir,i)=>{
      fitCamera(still,new THREE.Vector3(...dir),1);
      renderer.render(scene,still);
      ctx.drawImage(renderer.domElement,i*side,0,side,side);
    });
    return sheet.toDataURL("image/jpeg",0.8);
  }finally{
    renderer.setPixelRatio(ratio);resize();
    if(outline) outline.visible=true;
    renderer.render(scene,camera);
  }
}


// ---- Authgear gate for AI and catalog submission ----
const AUTHGEAR_ISSUER="https://glimpse-oich6w.authgear.cloud";
const AUTHGEAR_CLIENT_ID="18324f953fd630b9";
function authToken(){
  // Match homepage storage: authSet falls back to sessionStorage when
  // localStorage throws, and hk3d-access is absent if Authgear returned
  // only an id_token (backend verifyAuthgearJwt accepts either).
  try{
    const get=k=>localStorage.getItem(k)||sessionStorage.getItem(k)||"";
    if(get("hk3d-admin-kind")!=="authgear")return "";
    for(const tok of [get("hk3d-access"),get("hk3d-admin")]){
      if(!tok)continue;
      let b=tok.split(".")[1]; if(!b)continue;
      b=b.replaceAll("-","+").replaceAll("_","/"); while(b.length%4)b+="=";
      const p=JSON.parse(atob(b));
      if(p.exp&&p.exp*1000>Date.now())return tok;
    }
    return "";
  }catch(e){return "";}
}
const GATE_TEXT={
 "zh-Hant":{title:"Beta waitlist",text:"建立帳戶加入 Beta waitlist，管理員批准後先可以用 AI 整 3D 物件同投稿。已批會員請登入。",login:"登入",signup:"加入 Beta waitlist",pending:"你已加入 Beta waitlist，審核中。批准後再返嚟就可以用。",home:"返首頁",agreeA:"我同意",agreeAnd:"及",agreeB:"。",terms:"服務條款",privacy:"私隱政策"},
 "zh-Hans":{title:"Beta waitlist",text:"创建账户加入 Beta waitlist，管理员批准后才可用 AI 做 3D 物件和投稿。已批会员请登录。",login:"登录",signup:"加入 Beta waitlist",pending:"你已加入 Beta waitlist，审核中。批准后再回来即可使用。",home:"回首页",agreeA:"我同意",agreeAnd:"及",agreeB:"。",terms:"服务条款",privacy:"隐私政策"},
 "en":{title:"Beta waitlist",text:"Create an account to join the Beta waitlist. AI create unlocks after admin approval. Approved members, log in.",login:"Log in",signup:"Join Beta waitlist",pending:"You are on the Beta waitlist, pending approval. Come back after approval to use AI create.",home:"Back to home",agreeA:"I agree to the ",agreeAnd:" and ",agreeB:".",terms:"Terms of Service",privacy:"Privacy Policy"}};
const CONSENT_VERSION="2026-12-19"; // keep in sync with homepage openAuthModal
function showGate(pending=false){
  const g=GATE_TEXT[lang]||GATE_TEXT.en;
  $("gateTitle").textContent=g.title; $("gateText").textContent=pending?g.pending:g.text;
  $("gateLogin").textContent=g.login; $("gateSignup").textContent=g.signup;
  // Same consent gate as the homepage login modal: no tick, no login/signup.
  $("gateAgreeText").innerHTML=esc(g.agreeA)
    +'<a href="/terms?lang='+lang+'" target="_blank" rel="noopener" style="color:#2563eb">'+esc(g.terms)+'</a>'
    +esc(g.agreeAnd)
    +'<a href="/privacy?lang='+lang+'" target="_blank" rel="noopener" style="color:#2563eb">'+esc(g.privacy)+'</a>'
    +esc(g.agreeB);
  let agreed=false;
  try{const c=JSON.parse(localStorage.getItem("hk3d-consent")||"null");agreed=!!(c&&c.version===CONSENT_VERSION);}catch(e){}
  const box=$("gateAgree"); box.checked=agreed;
  const sync=()=>{$("gateLogin").disabled=!box.checked;$("gateSignup").disabled=!box.checked;};
  box.onchange=sync; sync();
  $("gate").style.display="flex";
}
function b64uBytes(buf){return btoa(String.fromCharCode(...new Uint8Array(buf))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");}
async function gateLogin(page){
  if(!$("gateAgree").checked)return;
  if(!AUTHGEAR_ISSUER||!AUTHGEAR_CLIENT_ID)return alert("Sign-in is not configured.");
  try{localStorage.setItem("hk3d-consent",JSON.stringify({version:CONSENT_VERSION,terms:true,privacy:true,agreed_at:new Date().toISOString(),lang}));}catch(e){}
  const verifier=b64uBytes(crypto.getRandomValues(new Uint8Array(32)).buffer);
  const challenge=b64uBytes(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier)));
  const state=b64uBytes(crypto.getRandomValues(new Uint8Array(16)).buffer);
  const redirect=location.origin+"/admin";
  const ret=location.pathname+location.search;
  try{localStorage.setItem("hk3d-pkce",JSON.stringify({verifier,state,redirect_uri:redirect,issuer:AUTHGEAR_ISSUER,client_id:AUTHGEAR_CLIENT_ID,ret,ts:Date.now()}));}catch(e){}
  sessionStorage.setItem("hk3d-pkce-verifier",verifier);
  sessionStorage.setItem("hk3d-pkce-state",state);
  sessionStorage.setItem("hk3d-auth-return",ret);
  const q=new URLSearchParams({response_type:"code",client_id:AUTHGEAR_CLIENT_ID,redirect_uri:redirect,scope:"openid profile email",code_challenge:challenge,code_challenge_method:"S256",state,x_page:page});
  rememberStudioDraft(ret,state);
  location.href=AUTHGEAR_ISSUER+"/oauth2/authorize?"+q.toString();
}
$("gateLogin").addEventListener("click",()=>gateLogin("login"));
$("gateSignup").addEventListener("click",()=>gateLogin("signup"));
$("gateClose").onclick=()=>{$("gate").style.display="none";};

const studioLabels = {
  en:["Creation studio","${VIBE_HEADINGS["en"]}","Starter models","Model parts","Add","Select a part in the viewport or list.","Dimensions","Width","Height","Depth","Position","Color","Material","Delete part","Model settings","Undo","Redo","Fit view","Visual review","New model","Edit model","Starter model","AI draft","Generating…","Reviewing views","Corrections applied","No changes needed","Review unavailable. Your model is unchanged.","Download or submission could not be prepared.","Sign in for AI","Close","Visual review complete","Review limit reached"],
  "zh-Hant":["創作工作室","${VIBE_HEADINGS["zh-Hant"]}","入門模型","模型零件","新增","點擊模型或清單以選擇零件。","尺寸","寬度","高度","深度","位置","顏色","材質","刪除零件","模型設定","復原","重做","重設視角","視覺檢查","新模型","修改模型","入門模型","AI 草稿","生成中…","檢查視角","已套用修正","毋須修改","暫時無法檢查，模型保持不變。","未能準備下載或投稿。","登入以使用 AI","關閉","視覺檢查完成","已達檢查次數上限"],
  "zh-Hans":["创作工作室","${VIBE_HEADINGS["zh-Hans"]}","入门模型","模型零件","新增","点击模型或列表以选择零件。","尺寸","宽度","高度","深度","位置","颜色","材质","删除零件","模型设置","撤销","重做","重置视角","视觉检查","新模型","修改模型","入门模型","AI 草稿","生成中…","检查视角","已应用修正","无需修改","暂时无法检查，模型保持不变。","无法准备下载或投稿。","登录以使用 AI","关闭","视觉检查完成","已达检查次数上限"]
};
const labelKeys = "studio heading starter parts add pick dimensions width height depth position color material remove settings undo redo fit review create edit preset draft building reviewing patched clean unavailable exportError signIn close complete limit".split(" ");
const ui = key => studioLabels[lang][labelKeys.indexOf(key)];
const shapeNames = {
  en:["Box","Cylinder","Sphere","Cone","Torus","Plane","Rounded box","Capsule","Curved tube","Lathed profile","Extruded profile"],
  "zh-Hant":["方盒","圓柱","球體","圓錐","圓環","平面","圓角方盒","膠囊","曲管","旋轉曲面","拉伸截面"],
  "zh-Hans":["方盒","圆柱","球体","圆锥","圆环","平面","圆角方盒","胶囊","曲管","旋转曲面","拉伸截面"]
};
const materialNames = {
  en:["Matte","Neon","Glass","Chrome","Wood"],
  "zh-Hant":["霧面","霓虹","玻璃","鍍鉻","木紋"],
  "zh-Hans":["哑光","霓虹","玻璃","镀铬","木纹"]
};
const MAX_PASSES = 2;
let currentSpec=null, selectedId=null, busy=false, premise="", source="preset";
const past=[], future=[];
const STUDIO_DRAFT_KEY="hk3d-vibe-signin-draft";
const STUDIO_RETURN_KEY="hk3d-vibe-signin-return";
const STUDIO_DRAFT_TTL=15*60*1000;

function snapshot(){
  return {spec:structuredClone(currentSpec),selectedId,premise,source};
}
function rememberStudioDraft(ret,nonce){
  const draft={ret,nonce,savedAt:Date.now(),current:snapshot(),prompt:$("prompt").value,mode:$("mode").value};
  try{sessionStorage.setItem(STUDIO_DRAFT_KEY,JSON.stringify({...draft,past,future}));}
  catch(e){
    try{sessionStorage.setItem(STUDIO_DRAFT_KEY,JSON.stringify(draft));}catch(e){}
  }
}
function readStudioDraft(){
  try{localStorage.removeItem(STUDIO_DRAFT_KEY);}catch(e){}
  let draft,nonce;
  try{
    const saved=sessionStorage.getItem(STUDIO_DRAFT_KEY);
    nonce=sessionStorage.getItem(STUDIO_RETURN_KEY);
    sessionStorage.removeItem(STUDIO_DRAFT_KEY);
    sessionStorage.removeItem(STUDIO_RETURN_KEY);
    draft=JSON.parse(saved);
  }catch(e){return null;}
  const ret=location.pathname+location.search;
  if(!draft || !nonce || draft.nonce!==nonce || draft.ret!==ret || !authToken()) return null;
  const age=Date.now()-draft.savedAt;
  if(!Number.isFinite(draft.savedAt) || age<0 || age>STUDIO_DRAFT_TTL) return null;
  const readState=state=>{
    const result=validateSpec(state?.spec);
    if(!result.ok) return null;
    const {spec}=result;
    return {spec,selectedId:spec.parts.some(p=>p.id===state.selectedId)?state.selectedId:null,
      premise:typeof state.premise==="string"?state.premise.slice(0,300):"",source:state.source==="draft"?"draft":"preset"};
  };
  const state=readState(draft.current);
  if(!state) return null;
  for(const [items,history] of [[draft.past,past],[draft.future,future]]){
    if(Array.isArray(items)) history.push(...items.slice(-40).map(readState).filter(Boolean));
  }
  return {state,prompt:typeof draft.prompt==="string"?draft.prompt.slice(0,300):"",mode:draft.mode==="edit"?"edit":"create"};
}
function restore(state,preserveCamera){
  ({spec:currentSpec,selectedId,premise,source}=state);
  renderSpec(currentSpec,{preserveCamera});
  renderInspector();
  updateToolbar();
}
function commit(spec,{selected=selectedId,design=premise,origin=source,preserveCamera=true}={}){
  if(currentSpec){ past.push(snapshot()); if(past.length>40) past.shift(); }
  future.length=0;
  restore({spec,selectedId:selected,source:origin,premise:design},preserveCamera);
}
function travel(from,to){
  if(busy || !from.length) return;
  to.push(snapshot());
  restore(from.pop(),false);
}
$("undoBtn").onclick=()=>travel(past,future);
$("redoBtn").onclick=()=>travel(future,past);
$("fitBtn").onclick=fitView;
function updateToolbar(){
  const presetIndex=source==="preset"
    ?Object.values(I18N).map(locale=>locale.examples.indexOf(premise)).find(index=>index>=0)
    :undefined;
  const name=t().examples[presetIndex]??(lang==="en"?currentSpec.name:currentSpec.name_zh);
  $("badge").textContent=name+" · "+ui(source);
  $("undoBtn").disabled=busy||!past.length;
  $("redoBtn").disabled=busy||!future.length;
  for(const id of ["reviewBtn","addPart","send","downloadBtn","submitBtn"]) $(id).disabled=busy;
  $("addPart").disabled=busy||currentSpec.parts.length>=MAX_PARTS;
  for(const button of $("examples").querySelectorAll("button")) button.disabled=busy;
}
function setBusy(value){
  busy=value;updateToolbar();renderInspector();
}
function selectPart(id){
  selectedId=id;
  updateOutline();renderInspector();
}
function partLabel(part){
  const name = shapeNames[lang][SHAPES.indexOf(part.shape)];
  return /^part-\\d+$/.test(part.name) ? name+" "+part.name.slice(5) : part.name;
}
function options(values,names,selected){
  return values.map((v,i)=>"<option value='"+v+"'"+(v===selected?" selected":"")+">"+esc(names[i])+"</option>").join("");
}
function editPart(key, value, axis){
  const next=structuredClone(currentSpec);
  const part=next.parts.find(p=>p.id===selectedId);
  if(axis===undefined) part[key]=value;
  else part[key][axis]=value;
  if(part.bindings){
    part.bindings=part.bindings.filter(b=>b.target!==(axis===undefined?key:key+"."+axis));
    if(!part.bindings.length) delete part.bindings;
  }
  if(JSON.stringify(next)!==JSON.stringify(currentSpec)) commit(next);
}
function renderInspector(){
  if(!currentSpec) return;
  const selected=currentSpec.parts.find(p=>p.id===selectedId);
  const resolved=resolveSpec(currentSpec);
  $("partList").replaceChildren(...currentSpec.parts.map(part=>{
    const button=document.createElement("button");
    button.type="button";button.className="part";button.textContent=partLabel(part);
    button.setAttribute("aria-pressed",String(part.id===selectedId));button.disabled=busy;
    button.onclick=()=>selectPart(part.id);
    const swatch=document.createElement("span");swatch.className="swatch";
    swatch.style.background=(resolved.find(p=>p.sourceId===part.id)||part).color;button.append(swatch);
    return button;
  }));
  const shown=resolved.find(p=>p.sourceId===selectedId)||selected;
  const axes=(key,names,min,max)=>"<div class='axes'>"+names.map((name,i)=>
    "<label>"+name+"<input id='part-"+key+"-"+i+"' type='number' step='any' min='"+min+"' max='"+max+"' value='"+Math.round(shown[key][i]*1000)/1000+"'></label>").join("")+"</div>";
  $("editor").innerHTML=!shown?"<p>"+ui("pick")+"</p>":
    "<h3>"+esc(partLabel(selected))+"</h3><h3>"+ui("dimensions")+"</h3>"+
    axes("size",[ui("width"),ui("height"),ui("depth")],0.02,6)+
    "<h3>"+ui("position")+"</h3>"+axes("pos",["X","Y","Z"],-5,5)+
    "<div class='finish'><label>"+ui("color")+"<input id='part-color' type='color' value='"+shown.color+"'></label>"+
    "<label>"+ui("material")+"<select id='part-material'>"+options(MATERIALS,materialNames[lang],shown.material||"matte")+"</select></label></div>"+
    "<button id='deletePart' class='tbtn' type='button'>"+ui("remove")+"</button>";
  if(shown){
    for(const [key,min,max] of [["size",0.02,6],["pos",-5,5]]){
      for(let i=0;i<3;i++){
        const input=$("part-"+key+"-"+i);
        input.onchange=()=>editPart(key,num(input.value,min,max,shown[key][i]),i);
      }
    }
    $("part-material").onchange=e=>editPart("material",e.target.value);
    $("part-color").onchange=e=>editPart("color",e.target.value);
    $("deletePart").onclick=()=>{
      if(currentSpec.parts.length<2) return;
      const next=structuredClone(currentSpec);
      next.parts=next.parts.filter(p=>p.id!==selectedId);
      commit(next,{selected:null});
    };
    $("deletePart").disabled=currentSpec.parts.length<2;
  }
  $("params").replaceChildren();
  const heading=document.createElement("h3");heading.textContent=ui("settings");$("params").append(heading);
  for(const par of currentSpec.parameters){
    const row=document.createElement("label");row.className="prow";
    const title=document.createElement("span");title.className="plabel";
    const name=document.createElement("span");
    name.textContent=par.key==="overall_scale" ? (lang==="en"?"Overall scale":lang==="zh-Hans"?"整体大小":"整體大小") : lang==="en"?par.label_en:par.label;
    const val=document.createElement("b");
    const input=document.createElement("input");
    input.type=par.type==="color"?"color":"range";
    if(par.type!=="color"){input.min=par.min;input.max=par.max;input.step=par.step;}
    input.value=par.value;
    const display=()=>{val.textContent=input.type==="color"?input.value:Number(input.value).toFixed(2)+(par.unit||"");};
    input.oninput=display;display();
    input.onchange=()=>{
      const next=structuredClone(currentSpec);
      next.parameters.find(p=>p.key===par.key).value=input.type==="color"?input.value:Number(input.value);
      commit(next);
    };
    title.append(name,val);row.append(title,input);$("params").append(row);
  }
  if(busy) for(const el of $("inspector").querySelectorAll("input,select,button")) el.disabled=true;
  else $("shape").disabled=false;
}
$("addPart").onclick=()=>{
  const next=structuredClone(currentSpec);
  const shape=$("shape").value;
  const id="part-"+crypto.randomUUID().slice(0,8);
  next.parts.push(P(shape,[0.6,0.6,0.6],[0,0.3,0],"#6b8df1",{id,name:shapeNames[lang][SHAPES.indexOf(shape)]}));
  commit(next,{selected:id});
};

function addStatus(key,detail=""){
  const line=document.createElement("p");line.className="status";
  const title=document.createElement("strong");title.textContent=ui(key);line.append(title," "+detail);
  $("msgs").append(line);
  $("msgs").scrollTop=$("msgs").scrollHeight;
  return line;
}
async function aiRequest(path,body){
  const token=authToken(); if(!token){showGate();return null;}
  try{
    const response=await fetch(VIBE_API+path,{method:"POST",signal:AbortSignal.timeout(55000),
      headers:{"Content-Type":"application/json",Authorization:"Bearer "+token}, body:JSON.stringify(body)});
    if(response.status===401||response.status===403){showGate(response.status===403);return null;}
    if(!response.ok) return null;
    return await response.json();
  }catch(e){return null;}
}
async function reviewModel(){
  for(let pass=1;pass<=MAX_PASSES;pass++){
    addStatus("reviewing",pass+"/"+MAX_PASSES);
    const result=await aiRequest("/critique",{prompt:premise,spec:currentSpec,lang,image:captureViews()});
    const checked=validateSpec(result?.spec);
    if(!checked.ok){addStatus("unavailable");return;}
    if(!result.changed){addStatus("clean",result.note);return;}
    if(JSON.stringify(checked.spec)===JSON.stringify(currentSpec)){addStatus("clean",result.note);return;}
    commit(checked.spec);
    addStatus("patched",result.note);
  }
  addStatus("limit");
}
$("reviewBtn").onclick=async()=>{
  if(!authToken()){showGate();return;}
  $("msgs").replaceChildren();setBusy(true);
  try{await reviewModel();}catch(e){addStatus("unavailable");}finally{setBusy(false);}
};
async function handlePrompt(prompt,mode){
  if(!prompt || busy) return;
  if(!authToken()){showGate();return;}
  $("msgs").replaceChildren();setBusy(true);
  try{
    addStatus("building");
    const result=await aiRequest("",{prompt,spec:mode==="edit"?currentSpec:null,lang,mode});
    const checked=validateSpec(result?.spec);
    if(checked.ok){
      commit(checked.spec,{selected:null,design:prompt,origin:"draft",preserveCamera:mode==="edit"});
      $("prompt").value="";
      addStatus("draft",result.model);
      try{await reviewModel();}catch(e){addStatus("unavailable");}
      return;
    }
    if($("gate").style.display==="flex") return;
    const local = mode==="edit" ? applyEdit(currentSpec,prompt)?.spec : localGenerate(prompt);
    const fallback=validateSpec(local);
    if(fallback.ok){
      commit(fallback.spec,{selected:null,design:prompt,origin:"preset",preserveCamera:mode==="edit"});
      $("prompt").value="";
      addStatus("preset",t().badgeLocal);
    }else addStatus("unavailable");
  }finally{setBusy(false);}
}
$("composer").onsubmit=e=>{e.preventDefault();handlePrompt($("prompt").value.trim(),$("mode").value);};

// ---- GLB export (real GLTFExporter, binary) ----
async function exportGlbBlob(){
  const exporter = new GLTFExporter();
  const result = await exporter.parseAsync(modelGroup, { binary:true });
  return new Blob([result], { type:"model/gltf-binary" });
}
function fileSlug(){
  return (currentSpec?.name||"vibe-asset").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"") || "vibe-asset";
}
$("downloadBtn").addEventListener("click", async ()=>{
  if(!modelGroup) return;
  setBusy(true);
  try{
    const blob = await exportGlbBlob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = fileSlug()+".glb"; a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }catch(e){addStatus("exportError");}finally{setBusy(false);}
});

async function openPanel(){
  if(!authToken()){showGate();return;}
  const d=t();
  const spec=structuredClone(currentSpec), slug=fileSlug();
  setBusy(true);
  try{
    if(outline) outline.visible=false;
    renderer.render(scene,camera);
    const previewPromise=new Promise(resolve=>renderer.domElement.toBlob(resolve,"image/png"));
    if(outline) outline.visible=true;
    const [glb,preview]=await Promise.all([exportGlbBlob(),previewPromise]);
    const field=(id,label,value)=>"<label for='"+id+"'>"+esc(label)+" *</label><input id='"+id+"' maxlength='200' value='"+esc(value)+"' required>";
    let author="";
    try{
      const user=JSON.parse(localStorage.getItem("hk3d-user")||sessionStorage.getItem("hk3d-user")||"{}");
      author=user.name||(user.email||"").split("@")[0]||"";
    }catch(e){}
    $("panelBox").innerHTML="<h2 id='panelTitle'>"+esc(d.panelTitle)+"</h2><p>"+esc(d.panelNote)+"</p>"
      +"<form id='catalogForm'>"
      +field("pf-name",d.fName,spec.name)+field("pf-title",d.fTitleZh,spec.name_zh)
      +"<label for='pf-cat'>"+esc(d.fCategory)+"</label><select id='pf-cat'>"
      +options(CATEGORIES,CATEGORIES.map(c=>d.categories[c]),spec.category)+"</select>"
      +"<label for='pf-desc'>"+esc(d.fDesc)+"</label><textarea id='pf-desc' rows='2' maxlength='2000'>"+esc(d.descDefault)+"</textarea>"
      +field("pf-author",d.fAuthor,author)
      +"<label for='pf-lic'>"+esc(d.fLicence)+"</label><select id='pf-lic'>"
      +options(LICENCES,LICENCES,"CC BY 4.0")+"</select>"
      +"<p id='submitMsg' role='status'></p><div class='row'><button class='tbtn primary' id='confirmBtn'>"+esc(d.confirm)+"</button>"
      +"<button class='tbtn' id='closeBtn' type='button'>"+esc(d.close)+"</button></div></form>";
    $("catalogForm").onsubmit=async e=>{
      e.preventDefault();
      const token=authToken(); if(!token){showGate();return;}
      const fields={name:$("pf-name").value.trim(),title_zh:$("pf-title").value.trim(),category:$("pf-cat").value,
        description:$("pf-desc").value,author:$("pf-author").value.trim(),licence:$("pf-lic").value,tags:"vibe-coded, procedural, parametric"};
      const msg=$("submitMsg");
      if(!fields.name||!fields.title_zh||!fields.author){msg.textContent=d.invalid;return;}
      const button=$("confirmBtn");
      button.disabled=true;msg.textContent=d.submitting;
      try{
        const form=new FormData();
        Object.entries(fields).forEach(([key,value])=>form.append(key,value));
        form.append("source_spec",JSON.stringify(spec));
        form.append("model",glb,slug+".glb");
        if(preview) form.append("preview",preview,slug+".png");
        const response=await fetch(SUBMIT_API,{method:"POST",headers:{Authorization:"Bearer "+token},body:form});
        if(response.status===401||response.status===403){button.disabled=false;showGate(response.status===403);return;}
        const data=await response.json();
        if(response.ok&&data.ok){msg.textContent=d.submitted+" (#"+data.id+")";return;}
        msg.textContent=d.failed+" · "+response.status;
      }catch(e){msg.textContent=d.failed;}
      button.disabled=false;
    };
    $("closeBtn").onclick=()=>{$("panel").style.display="none";};
    $("panel").style.display="flex";
    $("pf-name").focus();
  }catch(e){addStatus("exportError");}finally{setBusy(false);}
}
$("submitBtn").onclick=openPanel;
$("panel").onclick=e=>{if(e.target===$("panel")) $("panel").style.display="none";};

function applyLang(){
  document.documentElement.lang=lang;
  document.title=ui("heading")+" · HK3D";
  $("logoA").textContent=t().logoA+"3D";
  $("logoA").href="/?lang="+lang;
  for(const [id,key] of Object.entries({headline:"heading",eyebrow:"studio",partsTitle:"parts",addPart:"add",
    undoBtn:"undo",redoBtn:"redo",fitBtn:"fit",reviewBtn:"review",examplesTitle:"starter",gateClose:"close"})) $(id).textContent=ui(key);
  $("prompt").placeholder=t().placeholder;$("prompt").setAttribute("aria-label",t().placeholder);
  $("send").textContent=t().send;
  $("downloadBtn").textContent=t().download;
  $("submitBtn").textContent=lang==="en"?"Submit to Catalog":lang==="zh-Hans"?"提交到目录":"提交到目錄";
  $("hint").textContent=t().hint;
  $("shape").setAttribute("aria-label",ui("parts"));
  $("shape").innerHTML=options(SHAPES,shapeNames[lang],$("shape").value);
  $("mode").setAttribute("aria-label",ui("studio"));
  $("mode").innerHTML=options(["create","edit"],[ui("create"),ui("edit")],$("mode").value);
  for(const button of document.querySelectorAll("#langswitch button")){
    button.classList.toggle("active",button.dataset.lang===lang);
    button.setAttribute("aria-pressed",String(button.dataset.lang===lang));
  }
  for(const child of $("examples").querySelectorAll("button")) child.remove();
  t().examples.forEach(prompt=>{
    const button=document.createElement("button");
    button.className="chip";button.type="button";button.textContent=prompt;
    button.onclick=()=>{
      $("msgs").replaceChildren();
      commit(validateSpec(localGenerate(prompt)).spec,{selected:null,design:prompt,origin:"preset",preserveCamera:false});
    };
    $("examples").append(button);
  });
  renderInspector();updateToolbar();
}
for(const button of document.querySelectorAll("#langswitch button")){
  button.onclick=()=>{
    lang=button.dataset.lang;
    try{
      localStorage.setItem("hk3d-lang",lang);
      const url=new URL(location.href);url.searchParams.set("lang",lang);history.replaceState(null,"",url);
    }catch(e){}
    applyLang();
  };
}
const savedDraft=readStudioDraft();
if(savedDraft) restore(savedDraft.state,false);
else{
  premise=t().examples[0];
  currentSpec=validateSpec(localGenerate(premise)).spec;
  renderSpec(currentSpec);
}
applyLang();
if(savedDraft){
  $("prompt").value=savedDraft.prompt;
  $("mode").value=savedDraft.mode;
}
<\/script>
</body>
</html>
`;

const TEMPLE_HTML = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>天后廟求籤 — 香港 3D 資產資料庫</title>
<meta name="description" content="入天后廟拜神求籤：3D 天后廟場景、善信入廟、搖籤筒求籤解籤。娛樂 prototype。">
<link rel="canonical" href="https://hk-3d-objects-web.taigu3103.workers.dev/temple">
<meta property="og:title" content="天后廟求籤">
<meta property="og:description" content="搖籤筒，求一支籤。3D 天后廟場景。">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website"><meta property="og:site_name" content="香港 3D 資產資料庫">
<meta property="og:url" content="https://hk-3d-objects-web.taigu3103.workers.dev/temple">
<meta property="og:locale" content="zh_HK">
<meta property="og:image" content="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/hk-temple-preview.jpg?v=batch2">
<meta property="og:image:alt" content="3D 天后廟模型">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="天后廟求籤">
<meta name="twitter:description" content="入廟搖籤筒，求一支籤，籤文可以分享。">
<meta name="twitter:image" content="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/hk-temple-preview.jpg?v=batch2">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":"天后廟求籤","url":"https://hk-3d-objects-web.taigu3103.workers.dev/temple","applicationCategory":"EntertainmentApplication","operatingSystem":"Web","inLanguage":["zh-Hant","zh-Hans","en"],"offers":{"@type":"Offer","price":"0","priceCurrency":"HKD"},"isPartOf":{"@type":"WebSite","name":"Hong Kong 3D Asset Database","url":"https://hk-3d-objects-web.taigu3103.workers.dev/"}}</script>
<link rel="preconnect" href="https://ajax.googleapis.com" crossorigin><link rel="preconnect" href="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev" crossorigin>
<script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"></script>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"PingFang HK","Microsoft JhengHei",sans-serif;background:#1a0f0a;color:#fff7ea}
header{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:12px;padding:10px 16px;background:rgba(26,15,10,.88);backdrop-filter:blur(8px);border-bottom:1px solid #5a2d18}
header a{color:#ffd98a;text-decoration:none;font-weight:700}
header .sp{flex:1}
.lang button{background:none;border:1px solid #8a5a2b;color:#ffd98a;border-radius:999px;padding:4px 10px;cursor:pointer}
.lang button.on{background:#b91c1c;color:#fff;border-color:#b91c1c}
.stage{position:relative;height:min(62vh,560px);overflow:hidden;background:radial-gradient(ellipse at 50% 30%,#4a2410,#1a0f0a 75%)}
model-viewer{width:100%;height:100%;--poster-color:transparent;touch-action:pan-y}
.crowd{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.loading{position:absolute;inset:0;display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;background:rgba(26,15,10,.45);color:#ffd98a;font-weight:700;pointer-events:none;transition:opacity .4s;z-index:5}
.loading.done{opacity:0}
.loading .bar{width:min(240px,60vw);height:8px;border-radius:99px;background:#5a2d18;overflow:hidden}
.loading .bar i{display:block;height:100%;width:0;background:#f59e0b;transition:width .2s}
.person{position:absolute;bottom:4%;width:22px;height:44px;opacity:0;animation:enter linear infinite}
.person .head{width:11px;height:11px;border-radius:50%;background:#f2c79b;margin:0 auto}
.person .body{width:18px;height:30px;border-radius:9px 9px 4px 4px;margin:1px auto 0}
@keyframes enter{0%{transform:translate(0,0) scale(1.15);opacity:0}8%{opacity:1}55%{opacity:1}100%{transform:translate(var(--dx),-46vh) scale(.32);opacity:0}}
.person i{display:block;animation:bob .45s ease-in-out infinite alternate}
@keyframes bob{from{transform:translateY(0)}to{transform:translateY(-3px)}}
.smoke{position:absolute;bottom:16%;width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.35);filter:blur(4px);animation:rise 5s linear infinite;pointer-events:none}
@keyframes rise{to{transform:translateY(-34vh) translateX(18px) scale(3.2);opacity:0}}
.lantern{position:absolute;top:6%;width:26px;height:34px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#ffb347,#c2410c);box-shadow:0 0 22px #f59e0b88;animation:sway 3.4s ease-in-out infinite alternate;transform-origin:top center;pointer-events:none}
@keyframes sway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
main{max-width:760px;margin:0 auto;padding:18px 16px 48px}
h1{text-align:center;margin:6px 0 2px;font-size:34px;letter-spacing:.12em}
.sub{text-align:center;color:#e8c9a0;margin:0 0 18px}
.card{background:#2a160c;border:1px solid #6b3a1c;border-radius:18px;padding:18px}
label{display:block;color:#ffd98a;margin-bottom:6px;font-weight:600}
input[type=text]{width:100%;padding:12px;border-radius:12px;border:1px solid #8a5a2b;background:#1a0f0a;color:#fff7ea;font-size:16px}
.tubeWrap{display:flex;flex-direction:column;align-items:center;gap:14px;margin:22px 0 6px}
.tube{position:relative;width:104px;height:150px}
.tube .sticks{position:absolute;left:14px;right:14px;top:0;height:74px}
.tube .stick{position:absolute;bottom:18px;width:7px;height:72px;border-radius:3px;background:linear-gradient(#e7c27a,#b98a3e);transform-origin:bottom center}
.tube .cup{position:absolute;left:0;right:0;bottom:0;height:96px;border-radius:10px 10px 16px 16px;background:linear-gradient(90deg,#7c2d12,#b45309 45%,#7c2d12);border:2px solid #f59e0b55;display:flex;align-items:center;justify-content:center;font-size:30px;letter-spacing:.2em;color:#ffe9b8}
.tube.shaking{animation:shake .12s linear infinite}
.tube.shaking .stick{animation:rattle .18s ease-in-out infinite alternate}
@keyframes shake{0%{transform:rotate(-4deg) translateY(0)}50%{transform:rotate(4deg) translateY(-5px)}100%{transform:rotate(-4deg) translateY(0)}}
@keyframes rattle{from{margin-bottom:0}to{margin-bottom:9px}}
.fallen{position:absolute;left:50%;top:-6px;width:12px;height:118px;border-radius:4px;background:linear-gradient(#f3d38a,#c99a45);color:#7c2d12;font-weight:800;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:translateX(-50%) translateY(30px) rotate(0);opacity:0;transition:all .7s cubic-bezier(.2,1.4,.4,1);box-shadow:0 6px 18px #0009;z-index:3}
.fallen.out{opacity:1;transform:translateX(46px) translateY(-34px) rotate(38deg)}
.bigbtn{background:#b91c1c;color:#fff;border:0;border-radius:999px;padding:14px 34px;font-size:19px;font-weight:800;cursor:pointer;box-shadow:0 6px 20px #b91c1c66}
.bigbtn:disabled{opacity:.55;cursor:wait}
.ghost{background:none;border:1px solid #8a5a2b;color:#ffd98a;border-radius:999px;padding:10px 20px;cursor:pointer}
.result{display:none;margin-top:20px;background:linear-gradient(#fff8e7,#f7e3ba);color:#4a2410;border-radius:16px;padding:22px;text-align:center;border:2px solid #d97706}
.result.show{display:block;animation:pop .5s ease}
@keyframes pop{from{transform:scale(.94);opacity:0}to{transform:scale(1);opacity:1}}
.result .no{font-size:15px;color:#92400e;letter-spacing:.3em}
.result .grade{font-size:40px;font-weight:900;color:#b91c1c;margin:4px 0}
.result .poem{font-size:21px;line-height:1.9;letter-spacing:.14em;margin:12px 0}
.result .mean{text-align:left;line-height:1.75;background:#fffdf6;border-radius:12px;padding:14px 16px}
.result .mean b{color:#b91c1c}
.note{color:#c9a06c;font-size:13px;text-align:center;margin-top:18px;line-height:1.7}
.row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px}
.shareTitle{font-weight:800;color:#92400e;margin:18px 0 10px}
.shareRow{display:flex;gap:9px;justify-content:center;flex-wrap:wrap}
.shareBtn{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:9px 15px;border-radius:999px;border:0;color:#fff;font-weight:800;font-size:14px;text-decoration:none;cursor:pointer;font-family:inherit}
.shareBtn:hover{transform:translateY(-1px);box-shadow:0 6px 16px #0003}
.shareBtn.fb{background:#1877f2}.shareBtn.x{background:#000}.shareBtn.wa{background:#25d366}.shareBtn.tg{background:#229ed9}.shareBtn.copyShare{background:#475569}.shareBtn.nativeShare{background:#b91c1c}
.shareMsg{min-height:20px;color:#15803d;font-size:13px;margin-top:8px}
@media(max-width:560px){h1{font-size:27px}.stage{height:44vh}}
</style></head><body>
<header><a href="/">香港 3D 資產資料庫</a><span class="sp"></span>
<span class="lang"><button data-l="zh-Hant" class="on">繁體</button> <button data-l="zh-Hans">簡體</button> <button data-l="en">EN</button></span></header>

<div class="stage">
<model-viewer id="templeModel" loading="eager" src="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/models/hk-temple.glb?v=batch2"
 poster="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/hk-temple-preview.jpg?v=batch2"
 camera-controls disable-zoom auto-rotate auto-rotate-delay="4000" rotation-per-second="10deg" interaction-prompt="none"
 camera-orbit="0deg 68deg auto" min-camera-orbit="auto 30deg auto" max-camera-orbit="auto 90deg auto"
 exposure="1.5" environment-image="neutral" shadow-intensity="0.7" alt="天后廟 3D 模型"></model-viewer>
<div class="loading" id="loading"><div id="loadingText">天后廟載入中…</div><div class="bar"><i id="loadingBar"></i></div></div>
<div class="lantern" style="left:12%"></div><div class="lantern" style="right:12%;animation-delay:-1.6s"></div>
<div class="crowd" id="crowd"></div>
</div>

<main>
<h1 id="tTitle">天后廟求籤</h1>
<p class="sub" id="tSub">善信入廟，誠心上香。默念所求，搖籤筒。</p>
<div class="card">
<label for="wish" id="tWishLabel">你想問咩？（可留空）</label>
<input type="text" id="wish" maxlength="60" placeholder="例如：今年轉工好唔好？">
<div class="tubeWrap">
<div class="tube" id="tube"><div class="sticks" id="sticks"></div><div class="fallen" id="fallen"></div><div class="cup">籤</div></div>
<button type="button" class="bigbtn" id="shakeBtn">搖籤筒</button>
<div id="status" style="color:#e8c9a0;min-height:22px"></div>
</div>
<div class="result" id="result">
<div class="no" id="rNo"></div><div class="grade" id="rGrade"></div>
<div class="poem" id="rPoem"></div>
<div class="mean" id="rMean"></div>
<div class="shareTitle" id="shareTitle">分享籤文</div>
<div class="shareRow">
<a class="shareBtn fb" id="shareFb" target="_blank" rel="noopener" aria-label="Share on Facebook">Facebook</a>
<a class="shareBtn x" id="shareX" target="_blank" rel="noopener" aria-label="Share on X">X</a>
<a class="shareBtn wa" id="shareWa" target="_blank" rel="noopener" aria-label="Share on WhatsApp">WhatsApp</a>
<a class="shareBtn tg" id="shareTg" target="_blank" rel="noopener" aria-label="Share on Telegram">Telegram</a>
<button type="button" class="shareBtn copyShare" id="shareCopyBtn">複製</button>
<button type="button" class="shareBtn nativeShare" id="shareNativeBtn" style="display:none">更多</button>
</div><div class="shareMsg" id="shareMsg" aria-live="polite"></div>
<div class="row"><button type="button" class="ghost" id="copyBtn" style="color:#92400e;border-color:#d97706">複製籤文</button>
<button type="button" class="ghost" id="againBtn" style="color:#92400e;border-color:#d97706">再求一支</button></div>
</div>
</div>
<p class="note" id="tNote">娛樂 prototype：3D 天后廟模型嚟自香港 3D 資產資料庫（風格化程序模型，唔係掃描）。籤詩為原創示意，唔係任何廟宇嘅正式籤文，亦唔構成宗教或人生建議。</p>
</main>
<script>
var I18N={
"zh-Hant":{title:"天后廟求籤",sub:"善信入廟，誠心上香。默念所求，搖籤筒。",wish:"你想問咩？（可留空）",ph:"例如：今年轉工好唔好？",shake:"搖籤筒",shaking:"搖緊…誠心默念",again:"再求一支",copy:"複製籤文",copied:"已複製",share:"分享籤文",shareCopy:"複製",shareMore:"更多",shareCopied:"已複製籤文同連結",no:"第 {n} 籤",note:"娛樂 prototype：3D 天后廟模型嚟自香港 3D 資產資料庫（風格化程序模型，唔係掃描）。籤詩為原創示意，唔係任何廟宇嘅正式籤文，亦唔構成宗教或人生建議。"},
"zh-Hans":{title:"天后庙求签",sub:"善信入庙，诚心上香。默念所求，摇签筒。",wish:"你想问什么？（可留空）",ph:"例如：今年转工好不好？",shake:"摇签筒",shaking:"摇紧…诚心默念",again:"再求一支",copy:"复制签文",copied:"已复制",share:"分享签文",shareCopy:"复制",shareMore:"更多",shareCopied:"已复制签文和链接",no:"第 {n} 签",note:"娱乐 prototype：3D 天后庙模型来自香港 3D 资产资料库（风格化程序模型，不是扫描）。签诗为原创示意，不是任何庙宇的正式签文，也不构成宗教或人生建议。"},
"en":{title:"Tin Hau Temple Fortune Sticks",sub:"Worshippers enter the temple. Think of your question, then shake the tube.",wish:"What do you want to ask? (optional)",ph:"e.g. Should I change jobs this year?",shake:"Shake the tube",shaking:"Shaking… focus on your question",again:"Draw again",copy:"Copy fortune",copied:"Copied",share:"Share this fortune",shareCopy:"Copy",shareMore:"More",shareCopied:"Fortune and link copied",no:"Stick No. {n}",note:"Entertainment prototype. The 3D Tin Hau temple model is from the Hong Kong 3D Asset Database (stylised procedural model, not a scan). Verses are original and illustrative, not any temple's official fortune sticks or religious advice."}};
var lang="zh-Hant";
function t(k){return I18N[lang][k]||k}
function applyLang(){document.getElementById("tTitle").textContent=t("title");document.getElementById("tSub").textContent=t("sub");
document.getElementById("tWishLabel").textContent=t("wish");document.getElementById("wish").placeholder=t("ph");
document.getElementById("shakeBtn").textContent=t("shake");document.getElementById("againBtn").textContent=t("again");
document.getElementById("copyBtn").textContent=t("copy");document.getElementById("shareTitle").textContent=t("share");document.getElementById("shareCopyBtn").textContent=t("shareCopy");document.getElementById("shareNativeBtn").textContent=t("shareMore");document.getElementById("tNote").textContent=t("note");if(current)updateShare();
document.documentElement.lang=lang;}
document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){lang=b.dataset.l;
document.querySelectorAll(".lang button").forEach(function(x){x.classList.toggle("on",x===b)});applyLang();};});

// crowd of worshippers walking into the temple
var crowd=document.getElementById("crowd"),colors=["#dc2626","#2563eb","#059669","#d97706","#7c3aed","#db2777","#0f766e","#ea580c","#334155","#be185d"];
for(var i=0;i<12;i++){var p=document.createElement("div");p.className="person";
var left=6+Math.random()*88;p.style.left=left+"%";
p.style.setProperty("--dx",((50-left)*0.55)+"vw");
p.style.animationDuration=(7+Math.random()*6)+"s";p.style.animationDelay=(-Math.random()*12)+"s";
p.innerHTML="<i><div class='head'></div><div class='body' style='background:"+colors[i%colors.length]+"'></div></i>";
crowd.appendChild(p);}
for(var s=0;s<5;s++){var sm=document.createElement("div");sm.className="smoke";
sm.style.left=(44+s*3)+"%";sm.style.animationDelay=(-s*1.1)+"s";crowd.appendChild(sm);}

// sticks in the tube
var sticks=document.getElementById("sticks");
for(var j=0;j<11;j++){var st=document.createElement("div");st.className="stick";
st.style.left=(j*7)+"px";st.style.transform="rotate("+(-9+j*1.8)+"deg)";
st.style.animationDelay=(j*0.03)+"s";sticks.appendChild(st);}

// original illustrative verses (not copied temple fortune texts)
var FORTUNES=[
{g:"上上籤",p:["海面風平浪不驚，","船頭燈火照前程。","有心人自逢佳境，","一步登高萬事成。"],m:"所求之事順勢而行，時機已到。事業有貴人扶持，財運漸入佳境；感情宜主動表達，健康無大礙。把握眼前機會，唔好猶豫太耐。"},
{g:"上籤",p:["春來花發滿庭芳，","舊事新枝兩相望。","莫道前路多風雨，","晴光已在屋簷旁。"],m:"事情向好發展，舊有根基會開新花。工作上嘅努力開始有人睇見；財務穩中有升，感情和氣生財。保持耐性，好消息近喇。"},
{g:"中平籤",p:["雲開未見月全明，","且把心燈照夜行。","進退之間留一步，","平平穩穩到天晴。"],m:"未係大展拳腳嘅時候，守成為上。事業按部就班，唔好冒進；財運平平，忌投機；感情多溝通，健康注意休息。"},
{g:"中籤",p:["山重水複路難分，","轉個彎來又一村。","莫向人前爭意氣，","退一步處有乾坤。"],m:"眼前有阻滯，但唔係死路。換個方法、搵人商量，往往就通。財務避免同人爭執借貸；感情放下意氣，健康留意情緒。"},
{g:"下籤",p:["逆風行船浪拍舟，","且收帆纜泊沙洲。","待得潮平風順日，","再揚歸棹莫強求。"],m:"現階段宜停一停、諗清楚，強求只會更攰。事業暫緩大動作，財運守財為先；感情冷靜期，健康要瞓夠。低潮會過，唔好喺低位做大決定。"},
{g:"上籤",p:["漁燈點點映江灣，","夜半歸舟載月還。","辛苦從來不白費，","倉中有穀心自安。"],m:"之前嘅付出開始有回報。工作成果被肯定，收入有增長機會；感情踏實溫暖，健康漸好。繼續做實事，唔使同人比較。"},
{g:"中上籤",p:["石橋流水響潺潺，","一步一步莫心煩。","有人指路休錯過，","過橋之後景更寬。"],m:"過程慢但方向啱。留意身邊人嘅提點，可能係關鍵。事業循序漸進，財運小有進帳；感情細水長流，健康無礙。"},
{g:"下下籤",p:["霧鎖重門路不通，","強行只怕陷泥中。","回頭檢點行裝整，","明日天清再啟程。"],m:"呢一刻唔適合硬闖，先處理好基本盤。事業檢討計劃，財務避免新投資同借貸；感情唔好衝口而出，健康優先。沉澱之後再出發，唔係輸，係儲力。"}];
var current=null,busy=false;
function rattle(){try{var ctx=new (window.AudioContext||window.webkitAudioContext)();
for(var k=0;k<14;k++){(function(k){setTimeout(function(){var o=ctx.createOscillator(),g=ctx.createGain();
o.type="square";o.frequency.value=900+Math.random()*700;g.gain.value=0.04;
o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+0.05);},k*110);})(k);}}catch(e){}}

function fortuneUrl(){
 if(!current)return "https://hk-3d-objects-web.taigu3103.workers.dev/temple";
 return "https://hk-3d-objects-web.taigu3103.workers.dev/temple?stick="+current.n+"&fortune="+current.fi+"&lang="+lang;
}
function fortuneText(){
 if(!current)return "";
 var NL=String.fromCharCode(10);
 return ["天后廟求籤 第"+current.n+"籤 "+current.f.g,current.f.p.join(NL),"解籤："+current.f.m].join(NL);
}
function updateShare(){
 if(!current)return;
 var url=fortuneUrl(),txt=fortuneText(),NL=String.fromCharCode(10);
 var short="天后廟求籤 第"+current.n+"籤 "+current.f.g+" "+current.f.p.join(" ");
 document.getElementById("shareFb").href="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url);
 document.getElementById("shareX").href="https://x.com/intent/post?text="+encodeURIComponent(short)+"&url="+encodeURIComponent(url);
 document.getElementById("shareWa").href="https://wa.me/?text="+encodeURIComponent(txt+NL+url);
 document.getElementById("shareTg").href="https://t.me/share/url?url="+encodeURIComponent(url)+"&text="+encodeURIComponent(txt);
 document.getElementById("shareMsg").textContent="";
}
function copyFortuneText(done){
 if(!current)return;
 var NL=String.fromCharCode(10),txt=fortuneText()+NL+fortuneUrl();
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done).catch(done);}
 else{var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();
 try{document.execCommand("copy")}catch(e){}ta.remove();done();}
}
function showCurrent(scroll){
 document.getElementById("rNo").textContent=t("no").replace("{n}",current.n)+(current.wish?" · "+current.wish:"");
 document.getElementById("rGrade").textContent=current.f.g;
 document.getElementById("rPoem").innerHTML=current.f.p.join("<br>");
 document.getElementById("rMean").innerHTML="<b>解籤：</b>"+current.f.m;
 document.getElementById("result").classList.add("show");
 document.getElementById("fallen").textContent="第"+current.n+"籤";
 document.getElementById("fallen").classList.add("out");
 updateShare();
 if(scroll)document.getElementById("result").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function draw(){
 if(busy)return;busy=true;
 var btn=document.getElementById("shakeBtn"),tube=document.getElementById("tube"),
 fallen=document.getElementById("fallen"),status=document.getElementById("status"),
 result=document.getElementById("result");
 btn.disabled=true;result.classList.remove("show");fallen.classList.remove("out");
 status.textContent=t("shaking");tube.classList.add("shaking");rattle();
 setTimeout(function(){
  tube.classList.remove("shaking");
  var n=1+Math.floor(Math.random()*100);
  var fi=Math.floor(Math.random()*FORTUNES.length);current={n:n,fi:fi,f:FORTUNES[fi],wish:document.getElementById("wish").value.trim()};
  fallen.textContent="第"+n+"籤";fallen.classList.add("out");
  setTimeout(function(){
   status.textContent="";showCurrent(true);
   btn.disabled=false;busy=false;
  },650);
 },1900);
}
document.getElementById("shakeBtn").onclick=draw;
document.getElementById("againBtn").onclick=draw;
document.getElementById("copyBtn").onclick=function(){
 var b=this;
 copyFortuneText(function(){b.textContent=t("copied");setTimeout(function(){b.textContent=t("copy")},1600);});
};
document.getElementById("shareCopyBtn").onclick=function(){
 copyFortuneText(function(){document.getElementById("shareMsg").textContent=t("shareCopied");});
};
if(navigator.share){document.getElementById("shareNativeBtn").style.display="inline-flex";}
document.getElementById("shareNativeBtn").onclick=function(){
 if(!current)return;
 if(navigator.share){navigator.share({title:t("title")+" 第"+current.n+"籤 "+current.f.g,text:fortuneText(),url:fortuneUrl()}).catch(function(){});}
 else{copyFortuneText(function(){document.getElementById("shareMsg").textContent=t("shareCopied");});}
};
(function(){var mv=document.getElementById("templeModel"),ld=document.getElementById("loading"),
bar=document.getElementById("loadingBar"),lt=document.getElementById("loadingText");
function done(){ld.classList.add("done");setTimeout(function(){ld.style.display="none"},450);}
mv.addEventListener("progress",function(e){if(e.detail&&e.detail.totalProgress!=null)bar.style.width=Math.round(e.detail.totalProgress*100)+"%";});
mv.addEventListener("load",done);
mv.addEventListener("error",function(){lt.textContent="3D 模型載入唔到，唔影響求籤";bar.style.width="100%";setTimeout(done,1600);});
setTimeout(done,12000);})();
(function(){try{var q=new URLSearchParams(location.search),ql=q.get("lang");
if(ql&&I18N[ql]){lang=ql;document.querySelectorAll(".lang button").forEach(function(x){x.classList.toggle("on",x.dataset.l===lang)});}
var stick=parseInt(q.get("stick"),10),fi=parseInt(q.get("fortune"),10);
if(stick>=1&&stick<=100&&fi>=0&&fi<FORTUNES.length){current={n:stick,fi:fi,f:FORTUNES[fi],wish:""};showCurrent(false);}
}catch(e){}})();
applyLang();
</script></body></html>
`;
const MTR_SIM_HTML = `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>地鐵模擬器 Metro Simulator — 星光站</title>
<meta name="description" content="第一身地鐵站模擬器：虛構星光站月台、乘客 NPC、手拎蛋撻奶茶，撞人、食嘢、掟嘢都有廣東話反應。First-person metro station simulator prototype at fictional Starlight Station.">
<link rel="canonical" href="https://hk-3d-objects-web.taigu3103.workers.dev/metro-sim">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Hong Kong 3D Asset Database">
<meta property="og:title" content="地鐵模擬器 Metro Simulator">
<meta property="og:description" content="入虛構星光站月台行一轉：拎住蛋撻撞 NPC、偷食、掟嘢，睇吓邊個鬧你。">
<meta property="og:url" content="https://hk-3d-objects-web.taigu3103.workers.dev/metro-sim">
<meta property="og:image" content="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/hk-mtr-platform-sign-preview.jpg?v=metro1">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="preconnect" href="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":"地鐵模擬器 Metro Simulator","url":"https://hk-3d-objects-web.taigu3103.workers.dev/metro-sim","applicationCategory":"GameApplication","operatingSystem":"Web","inLanguage":["zh-Hant","en"],"offers":{"@type":"Offer","price":"0","priceCurrency":"HKD"},"isPartOf":{"@type":"WebSite","name":"Hong Kong 3D Asset Database","url":"https://hk-3d-objects-web.taigu3103.workers.dev/"}}</script>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;overflow:hidden;background:#0b1220;font-family:system-ui,-apple-system,"PingFang HK","Microsoft JhengHei",sans-serif;color:#fff;touch-action:none}
#gl{position:fixed;inset:0}
canvas{display:block}
.hud{position:fixed;z-index:5;pointer-events:none}
#top{top:calc(env(safe-area-inset-top,0px) + 10px);left:12px;right:12px;display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.badge{background:rgba(8,15,30,.72);border:1px solid rgba(255,255,255,.22);border-radius:14px;padding:8px 12px;backdrop-filter:blur(6px)}
#title{font-weight:900;font-size:19px;line-height:1.15}
#title small{display:block;font-size:11px;font-weight:600;opacity:.75;letter-spacing:.04em}
#chaos{text-align:right;font-weight:800;font-size:14px;min-width:104px}
#stars{color:#fbbf24;font-size:17px;letter-spacing:2px}
#toast{top:18%;left:50%;transform:translateX(-50%) translateY(-8px);max-width:min(92vw,430px);background:rgba(255,255,255,.96);color:#111827;border-radius:16px;padding:10px 16px;font-weight:800;font-size:17px;text-align:center;opacity:0;transition:opacity .18s,transform .18s;box-shadow:0 10px 30px rgba(0,0,0,.35)}
#toast.show{opacity:1;transform:translateX(-50%) translateY(0)}
#toast small{display:block;font-size:12px;font-weight:600;color:#475569;margin-top:2px}
.bubble{position:fixed;z-index:4;pointer-events:none;background:#fff;color:#111827;font-weight:800;font-size:14px;border-radius:12px;padding:6px 10px;transform:translate(-50%,-100%);opacity:0;transition:opacity .15s;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.3)}
.bubble:after{content:"";position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);border:6px solid transparent;border-top-color:#fff;border-bottom:0}
#joy{touch-action:none;left:18px;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);width:128px;height:128px;border-radius:50%;background:rgba(255,255,255,.10);border:2px solid rgba(255,255,255,.35);pointer-events:auto}
#knob{position:absolute;left:50%;top:50%;width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.85);transform:translate(-50%,-50%);box-shadow:0 4px 14px rgba(0,0,0,.35)}
#btns{right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);display:flex;flex-direction:column;gap:10px;pointer-events:auto}
.act{pointer-events:auto;touch-action:manipulation;-webkit-user-select:none;user-select:none;width:76px;height:64px;border-radius:18px;border:2px solid rgba(255,255,255,.4);background:rgba(220,38,38,.88);color:#fff;font-weight:900;font-size:17px;cursor:pointer}
.act small{display:block;font-size:10px;font-weight:700;opacity:.85}
.act:active{transform:scale(.95)}
#btnEat{background:rgba(217,119,6,.9)}
#btnSwap{background:rgba(37,99,235,.9)}
#btnSound{background:rgba(15,23,42,.88);height:48px;font-size:14px}
#itemTag{right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 228px);font-size:13px;font-weight:800}
#hint{left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 8px);transform:translateX(-50%);font-size:11px;opacity:.8;text-align:center;width:max-content;max-width:96vw}
#start{position:fixed;inset:0;z-index:10;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,rgba(127,29,29,.88),rgba(8,15,30,.92));padding:20px}
.card{max-width:440px;width:100%;background:rgba(255,255,255,.97);color:#111827;border-radius:24px;padding:26px 24px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.45)}
.card h1{margin:0 0 4px;font-size:32px}
.card .en{color:#64748b;font-weight:700;font-size:13px;letter-spacing:.05em}
.card p{line-height:1.65;font-size:15px}
.line{display:inline-block;background:#dc2626;color:#fff;font-weight:900;border-radius:8px;padding:3px 10px}
#playBtn{pointer-events:auto;touch-action:manipulation;-webkit-user-select:none;user-select:none;background:#dc2626;color:#fff;border:0;border-radius:16px;font-size:20px;font-weight:900;padding:14px 34px;cursor:pointer;width:100%}
#playBtn:active{transform:scale(.98)}
.shareRow{display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap}
.shareRow button{pointer-events:auto;touch-action:manipulation;border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:7px 13px;font-weight:800;cursor:pointer;color:#111827}
#loadMsg{display:none;color:#b91c1c;font-weight:800;font-size:13px;margin-top:10px}
.note{font-size:11px;color:#94a3b8;line-height:1.5;margin-top:14px}
#src{position:fixed;z-index:6;top:calc(env(safe-area-inset-top,0px) + 76px);right:12px;font-size:11px;font-weight:800;background:rgba(37,99,235,.85);border-radius:999px;padding:3px 10px;display:none}
@media (max-width:520px){#title{font-size:16px}.act{width:68px;height:58px}#joy{width:116px;height:116px}}
</style>
<script type="importmap">
{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}
</script>
</head>
<body>
<div id="gl"></div>
<div class="hud" id="top">
  <div class="badge" id="title">地鐵模擬器<small>METRO SIMULATOR · 星光站 STARLIGHT STATION</small></div>
  <div class="badge" id="chaos">混亂值 <span id="score">0</span><div id="stars">☆☆☆☆☆</div></div>
</div>
<div id="src"></div>
<div class="hud" id="toast"></div>
<div class="bubble" id="bub0"></div><div class="bubble" id="bub1"></div><div class="bubble" id="bub2"></div>
<div class="hud badge" id="itemTag">手拎：蛋撻</div>
<div class="hud" id="joy"><div id="knob"></div></div>
<div class="hud" id="btns">
  <button class="act" id="btnThrow">掟！<small>THROW</small></button>
  <button class="act" id="btnEat">食<small>EAT</small></button>
  <button class="act" id="btnSwap">換<small>SWAP</small></button>
  <button class="act" id="btnSound">聲<small>SOUND ON</small></button>
</div>
<div class="hud" id="hint">左邊搖桿行路 · 右邊拖動望周圍 · WASD / 方向鍵都得</div>

<div id="start">
  <div class="card">
    <div class="en">HONG KONG 3D ASSET DATABASE</div>
    <h1>地鐵模擬器</h1>
    <div><span class="line">紅綫</span> <b>星光站</b> Starlight Station</div>
    <p>你手拎住蛋撻入咗月台。行去撞吓乘客、偷食一啖、或者掟出去——睇吓邊個鬧你，混亂值會唔會爆星。</p>
    <button id="playBtn">入站玩</button>
    <div id="loadMsg"></div>
    <div class="shareRow">
      <button data-share="threads">分享 Threads 連結</button>
      <button data-share="rednote">小紅書連結</button>
      <button data-share="youtube">YouTube 連結</button>
      <button data-share="x">X 連結</button>
    </div>
    <div class="note">虛構車站原型，站名同綫路均為原創。蛋撻、奶茶、列車同閘機模型來自香港 3D 資產資料庫。請勿喺真車站飲食或掟嘢。</div>
  </div>
</div>


<script>
// Classic UI layer: attaches every button/joystick handler immediately,
// independent of the Three.js module below. If the CDN module is slow or
// blocked on iPhone, buttons still respond and actions queue until ready.
(function(){
var $=function(id){return document.getElementById(id);};
var toastEl=$("toast"),toastTimer=0;
function toast(main,sub){toastEl.innerHTML=main+(sub?"<small>"+sub+"</small>":"");toastEl.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastEl.classList.remove("show");},2600);}
var UI=window.__metroUI={ready:false,playing:false,muted:false,joyVec:{x:0,y:0},lookDX:0,lookDY:0,queue:[],handlers:null,ac:null,toast:toast,version:"metro-sim-v3-kenney-npc"};
// --- iOS audio unlock: create + resume inside a real user gesture ---
UI.ensureAudio=function(){
  try{
    if(!UI.ac){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;UI.ac=new AC();}
    if(UI.ac.state==="suspended"&&UI.ac.resume)UI.ac.resume();
    // silent buffer kick, classic iOS unlock
    var buf=UI.ac.createBuffer(1,1,22050),src=UI.ac.createBufferSource();
    src.buffer=buf;src.connect(UI.ac.destination);if(src.start)src.start(0);
  }catch(e){}
  return UI.ac;
};
UI.beep=function(f,t0,dur,type,gain){
  if(UI.muted||!UI.ac)return;
  try{
    if(UI.ac.state==="suspended"&&UI.ac.resume)UI.ac.resume();
    var o=UI.ac.createOscillator(),g=UI.ac.createGain(),t=UI.ac.currentTime+(t0||0);
    o.type=type||"sine";o.frequency.value=f;
    g.gain.setValueAtTime(gain||0.08,t);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(UI.ac.destination);o.start(t);o.stop(t+dur+0.02);
  }catch(e){}
};
UI.chime=function(){UI.beep(880,0,0.35);UI.beep(659,0.32,0.5);};
UI.thud=function(){UI.beep(90,0,0.18,"triangle",0.16);};
UI.splat=function(){UI.beep(220,0,0.12,"square",0.05);UI.beep(140,0.06,0.2,"triangle",0.12);};

// --- original synthesised metro-style sounds (no ripped recordings) ---
UI.announce=function(text,lang,onend){
  if(UI.muted){if(onend)onend();return;}
  try{
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){if(onend)setTimeout(onend,600);return;}
    var u=new SpeechSynthesisUtterance(text);u.lang=lang||"zh-HK";u.rate=0.95;u.volume=1;
    var vs=window.speechSynthesis.getVoices()||[];
    for(var i=0;i<vs.length;i++){if(vs[i].lang&&vs[i].lang.toLowerCase().indexOf((lang||"zh-HK").toLowerCase().slice(0,5))===0){u.voice=vs[i];break;}}
    if(onend){var done=false;u.onend=function(){if(!done){done=true;onend();}};setTimeout(function(){if(!done){done=true;onend();}},Math.max(2500,text.length*450));}
    window.speechSynthesis.speak(u);
  }catch(e){if(onend)onend();}
};
UI.primeSpeech=function(){
  try{if(window.speechSynthesis&&window.SpeechSynthesisUtterance){var u=new SpeechSynthesisUtterance(" ");u.volume=0;window.speechSynthesis.speak(u);}}catch(e){}
};
UI.doorOpen=function(){ // ding-dong, twice
  [0,0.55].forEach(function(off){UI.beep(1046,off,0.28,"sine",0.09);UI.beep(784,off+0.28,0.4,"sine",0.09);});
};
UI.doorCloseBeeps=function(){ // standard 18 beeps
  for(var i=0;i<18;i++)UI.beep(880,i*0.24,0.11,"square",0.045);
};
UI.doorClose=function(){
  UI.announce("請勿靠近車門","zh-HK",function(){
    UI.announce("請不要靠近車門","zh-CN",function(){
      UI.announce("Please stand back from the train doors","en-US",function(){UI.doorCloseBeeps();});
    });
  });
};
UI.gateBeep=function(){UI.beep(1568,0,0.09,"sine",0.08);UI.beep(2093,0.1,0.14,"sine",0.08);};
UI.rumble=function(dur){
  if(UI.muted||!UI.ac)return;
  try{
    var ac=UI.ac,len=ac.sampleRate*dur,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
    for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(0.5+0.5*Math.sin(i/len*Math.PI));
    var src=ac.createBufferSource();src.buffer=buf;
    var f=ac.createBiquadFilter();f.type="lowpass";f.frequency.setValueAtTime(420,ac.currentTime);
    f.frequency.exponentialRampToValueAtTime(90,ac.currentTime+dur);
    var g=ac.createGain();g.gain.setValueAtTime(0.0001,ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.14,ac.currentTime+dur*0.4);
    g.gain.exponentialRampToValueAtTime(0.0001,ac.currentTime+dur);
    src.connect(f);f.connect(g);g.connect(ac.destination);src.start();src.stop(ac.currentTime+dur);
  }catch(e){}
};
UI.arrival=function(){
  UI.rumble(3.2);
  UI.announce("列車即將到達，請先讓乘客落車，請小心月台空隙","zh-HK");
};
UI.noEating=function(){UI.announce("車站入閘後及車廂內嚴禁飲食","zh-HK");};
// --- tap binding: touchend + click with dedupe (iOS in-app webviews) ---
function bindTap(el,fn){
  if(!el)return;var lastTouch=0;
  el.addEventListener("touchend",function(e){e.preventDefault();e.stopPropagation();lastTouch=Date.now();fn(e);},{passive:false});
  el.addEventListener("click",function(e){if(Date.now()-lastTouch<700)return;fn(e);});
}
UI.bindTap=bindTap;
function dispatch(action){
  UI.ensureAudio();
  if(UI.handlers&&UI.handlers.onAction){UI.handlers.onAction(action);}
  else{UI.queue.push(action);toast("3D 載入緊…","撳掣已收到，入到站即刻執行");}
}
bindTap($("playBtn"),function(){
  UI.ensureAudio();UI.primeSpeech();UI.playing=true;
  var st=$("start");st.style.display="none";st.style.pointerEvents="none";
  UI.chime();
  if(UI.handlers&&UI.handlers.onPlay)UI.handlers.onPlay();
  else toast("入站緊…","3D 載入中，搖桿同按鈕已經可以用");
});
bindTap($("btnThrow"),function(){dispatch("throw");});
bindTap($("btnEat"),function(){dispatch("eat");});
bindTap($("btnSwap"),function(){dispatch("swap");});
bindTap($("btnSound"),function(){
  UI.muted=!UI.muted;if(UI.muted&&window.speechSynthesis)try{window.speechSynthesis.cancel();}catch(e){}
  $("btnSound").innerHTML=UI.muted?"靜<small>SOUND OFF</small>":"聲<small>SOUND ON</small>";
  if(!UI.muted){UI.ensureAudio();UI.beep(880,0,0.15,"sine",0.08);}
  toast(UI.muted?"已靜音":"聲音開咗","");
});
document.querySelectorAll("[data-share]").forEach(function(b){
  bindTap(b,function(){
    UI.ensureAudio();
    var link=location.origin+"/go/"+b.dataset.share+"/metro-sim?c=metro-sim-v1";
    function copied(){b.textContent="已複製連結";}
    if(navigator.share){navigator.share({title:"地鐵模擬器 Metro Simulator",text:"入星光站月台拎住蛋撻撞 NPC",url:link}).catch(function(){});return;}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(link).then(copied,function(){b.textContent=link;});}
    else b.textContent=link;
  });
});
var utm=new URLSearchParams(location.search).get("utm_source");
if(utm){var sb=$("src");sb.style.display="block";sb.textContent="來自 "+utm;}
// --- joystick: pointer events + touch fallback ---
var joy=$("joy"),knob=$("knob"),joyId=null;
function joyMove(cx,cy){
  var r=joy.getBoundingClientRect();
  var dx=(cx-(r.left+r.width/2))/(r.width/2),dy=(cy-(r.top+r.height/2))/(r.height/2);
  var len=Math.hypot(dx,dy);if(len>1){dx/=len;dy/=len;}
  UI.joyVec.x=dx;UI.joyVec.y=dy;
  knob.style.transform="translate(calc(-50% + "+(dx*38)+"px),calc(-50% + "+(dy*38)+"px))";
}
function joyEnd(){joyId=null;UI.joyVec.x=0;UI.joyVec.y=0;knob.style.transform="translate(-50%,-50%)";}
joy.addEventListener("pointerdown",function(e){joyId=e.pointerId;try{joy.setPointerCapture(joyId);}catch(err){}joyMove(e.clientX,e.clientY);e.preventDefault();});
joy.addEventListener("pointermove",function(e){if(e.pointerId===joyId)joyMove(e.clientX,e.clientY);});
joy.addEventListener("pointerup",function(e){if(e.pointerId===joyId)joyEnd();});
joy.addEventListener("pointercancel",joyEnd);
joy.addEventListener("touchstart",function(e){var t=e.changedTouches[0];joyId="touch";joyMove(t.clientX,t.clientY);e.preventDefault();},{passive:false});
joy.addEventListener("touchmove",function(e){if(joyId==="touch"){var t=e.changedTouches[0];joyMove(t.clientX,t.clientY);e.preventDefault();}},{passive:false});
joy.addEventListener("touchend",function(e){e.preventDefault();joyEnd();},{passive:false});
// --- look drag on canvas container ---
var gl=$("gl"),lookId=null,lookLast=null;
function lookStart(id,x,y){lookId=id;lookLast={x:x,y:y};}
function lookMove(id,x,y){if(id!==lookId||!lookLast)return;UI.lookDX+=x-lookLast.x;UI.lookDY+=y-lookLast.y;lookLast={x:x,y:y};}
function lookEnd(id){if(id===lookId){lookId=null;lookLast=null;}}
gl.addEventListener("pointerdown",function(e){lookStart(e.pointerId,e.clientX,e.clientY);});
window.addEventListener("pointermove",function(e){lookMove(e.pointerId,e.clientX,e.clientY);});
window.addEventListener("pointerup",function(e){lookEnd(e.pointerId);});
gl.addEventListener("touchstart",function(e){var t=e.changedTouches[0];lookStart("touch",t.clientX,t.clientY);},{passive:true});
window.addEventListener("touchmove",function(e){if(lookId==="touch"){var t=e.changedTouches[0];lookMove("touch",t.clientX,t.clientY);}},{passive:true});
window.addEventListener("touchend",function(){lookEnd("touch");});
// --- load failure surface instead of silent dead buttons ---
function loadFail(msg){
  if(UI.ready)return;
  var m=$("loadMsg");if(m){m.style.display="block";m.textContent=msg;}
  toast("3D 載入唔到",msg);
}
window.addEventListener("error",function(e){
  if(e&&e.target&&(e.target.tagName==="SCRIPT"))loadFail("3D 程式載入失敗，檢查網絡後重新整理");
},true);
setTimeout(function(){if(!UI.ready)loadFail("載入耐咗啲…如果一直唔入，重新整理試吓");},9000);
})();
</script>

<script type="module">
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone as skeletonClone } from "three/addons/utils/SkeletonUtils.js";

const R2="https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/models/";
const ASSETS={
  tart:R2+"hk-egg-tart.glb?v=batch1",
  tea:R2+"hk-milk-tea.glb?v=batch1",
  gate:R2+"hk-mtr-fare-gate.glb?v=metro2"
};
const $=id=>document.getElementById(id);
const UI=window.__metroUI;
const toast=UI.toast;

// ---------- renderer / scene ----------
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
$("gl").appendChild(renderer.domElement);
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x1e293b);
scene.fog=new THREE.Fog(0x1e293b,30,85);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,0.05,200);
const player={pos:new THREE.Vector3(-14,1.65,-2.5),yaw:-Math.PI/2+0.35,pitch:-0.04,vel:new THREE.Vector3()};
scene.add(new THREE.HemisphereLight(0xffffff,0x334155,0.95));
const sun=new THREE.DirectionalLight(0xffffff,1.5);sun.position.set(8,14,6);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-30;sun.shadow.camera.right=30;sun.shadow.camera.top=20;sun.shadow.camera.bottom=-20;
scene.add(sun);
for(let x=-24;x<=24;x+=8){const p=new THREE.PointLight(0xfff7e0,18,16,1.8);p.position.set(x,4.4,0);scene.add(p);}

const M=(c,r,m)=>new THREE.MeshStandardMaterial({color:c,roughness:r===undefined?0.85:r,metalness:m||0});
function box(w,h,d,mat,x,y,z,parent){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(parent||scene).add(o);return o;}
function cyl(rt,rb,h,mat,x,y,z,parent,seg){const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||20),mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;(parent||scene).add(o);return o;}
function signTexture(lines,bg,fg,accent){
  const c=document.createElement("canvas");c.width=1024;c.height=256;const g=c.getContext("2d");
  g.fillStyle=bg;g.fillRect(0,0,1024,256);
  if(accent){g.fillStyle=accent;g.fillRect(0,0,1024,44);}
  g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
  const n=lines.length;
  lines.forEach((t,i)=>{g.font=(i===0?"900 92px":"700 54px")+" system-ui,sans-serif";g.fillText(t,512,256*(i+1)/(n+1)+(accent?16:0));});
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;return tex;
}
function sign(w,h,lines,bg,fg,accent,x,y,z,ry){
  const mat=new THREE.MeshBasicMaterial({map:signTexture(lines,bg,fg,accent)});
  const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);
  const back=box(w+0.08,h+0.08,0.07,M(0x111827,0.6,0.3),x,y,z);back.rotation.y=ry||0;
  o.translateZ(0.05);return o;
}

// ---------- station ----------
const colliders=[]; // {x,z,r}
(function buildStation(){
  // floor with tile stripes
  const floor=box(56,0.1,15,M(0xb8bec9,0.95),0,-0.05,0);floor.castShadow=false;
  for(let x=-27;x<=27;x+=3)box(0.06,0.012,15,M(0x8f97a5,0.95),x,0.006,0).castShadow=false;
  for(let z=-6;z<=6;z+=3)box(56,0.012,0.06,M(0x8f97a5,0.95),0,0.006,z).castShadow=false;
  // tactile yellow line + platform edge
  box(56,0.03,0.45,M(0xfacc15,0.9),0,0.015,3.55).castShadow=false;
  for(let x=-27;x<27;x+=0.9)cyl(0.055,0.055,0.035,M(0xeab308,0.9),x,0.03,3.55,scene,10).castShadow=false;
  box(56,0.5,0.35,M(0x475569,0.9),0,-0.25,4.35);
  // track bed + rails + sleepers
  box(56,0.1,3.6,M(0x2b2f36,1),0,-1.05,6.4).castShadow=false;
  [5.55,7.25].forEach(z=>box(56,0.09,0.09,M(0x9aa3ad,0.35,0.9),0,-0.82,z));
  for(let x=-27;x<=27;x+=1.1)box(0.28,0.07,2.5,M(0x4a3a2a,1),x,-0.93,6.4).castShadow=false;
  // tunnel wall behind track + station wall
  box(56,7,0.4,M(0x334155,0.95),0,2.4,8.6).castShadow=false;
  box(56,7,0.4,M(0xd7dde6,0.95),0,2.4,-7.6).castShadow=false;
  box(56,0.9,0.42,M(0xdc2626,0.7),0,3.55,-7.58).castShadow=false; // Red Line stripe
  // ceiling + light strips
  box(56,0.25,16.5,M(0xe8ecf2,0.95),0,5.1,0.4).castShadow=false;
  for(let x=-24;x<=24;x+=6){const s=box(3.6,0.07,0.5,new THREE.MeshBasicMaterial({color:0xfff6d8}),x,4.95,-1);s.castShadow=false;
    const s2=box(3.6,0.07,0.5,new THREE.MeshBasicMaterial({color:0xfff6d8}),x,4.95,2.6);s2.castShadow=false;}
  // pillars with station name plates
  for(let x=-21;x<=21;x+=7){
    box(0.85,5,0.85,M(0xe2e8f0,0.8),x,2.5,-4.6);
    box(0.9,0.9,0.9,M(0xdc2626,0.7),x,3.55,-4.6);
    colliders.push({x:x,z:-4.6,r:0.75});
    sign(1.7,0.55,["星光","Starlight"],"#ffffff","#111827","#dc2626",x,2.2,-4.14,0);
  }
  // hanging signs
  sign(5.2,1.15,["星光  Starlight","紅綫  Red Line"],"#111827","#ffffff","#dc2626",-7,3.9,0.6,0);
  sign(5.2,1.15,["出口  Exit  A2","海濱道  Harbourfront Rd"],"#facc15","#111827",null,9,3.9,0.6,0);
  sign(4.4,1.0,["請勿飲食","No eating or drinking"],"#ffffff","#dc2626",null,1,3.9,-3.4,0);
  // wall ads
  const ads=[["蛋撻 $8","新鮮出爐"],["奶茶走甜","茶餐廳"],["小心月台空隙","Mind the gap"],["先落後上","Let passengers alight first"]];
  ads.forEach((a,i)=>sign(3.4,1.7,a,i%2?"#0ea5e9":"#f59e0b","#ffffff",null,-18+i*11,1.9,-7.35,0));
  // benches
  [-12,0,12].forEach(x=>{box(3,0.12,0.6,M(0x94a3b8,0.5,0.6),x,0.55,-6.4);box(0.15,0.55,0.55,M(0x64748b,0.5,0.6),x-1.3,0.27,-6.4);box(0.15,0.55,0.55,M(0x64748b,0.5,0.6),x+1.3,0.27,-6.4);colliders.push({x:x,z:-6.4,r:1.2});});
  // fare gates row (west end)
  for(let i=0;i<4;i++){
    const z=-4.5+i*2.1;
    box(2.2,1.05,0.55,M(0xcbd5e1,0.4,0.7),-20.5,0.53,z);
    box(0.5,0.75,0.08,M(0x38bdf8,0.25,0.1),-19.9,0.62,z+0.72);
    colliders.push({x:-20.5,z:z,r:1.05});
  }
  sign(3.6,0.9,["入閘  Entry","拍卡  Tap card"],"#065f46","#ffffff",null,-20.5,3.4,-1.4,Math.PI/2);
  // escalator hint (east end)
  for(let i=0;i<7;i++)box(2.4,0.22,0.85,M(0x9aa3ad,0.5,0.7),23.5,0.3+i*0.42,-5.6+i*0.0);
  box(0.18,1.0,6.4,M(0x334155,0.5,0.5),22.2,1.7,-5.6).rotation.x=0.0;
  colliders.push({x:23.5,z:-5.6,r:1.6});
})();

// ---------- GLB loading ----------
const loader=new GLTFLoader();
function loadNorm(url,targetH){
  return new Promise(res=>{
    loader.load(url,g=>{
      const o=g.scene;const bb=new THREE.Box3().setFromObject(o);const size=new THREE.Vector3();bb.getSize(size);
      const s=targetH/Math.max(size.y,0.0001);o.scale.setScalar(s);
      const bb2=new THREE.Box3().setFromObject(o);const c=new THREE.Vector3();bb2.getCenter(c);
      const wrap=new THREE.Group();o.position.set(-c.x,-bb2.min.y,-c.z);wrap.add(o);
      wrap.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true;}});
      res(wrap);
    },undefined,()=>res(null));
  });
}
// generic procedural train: front cab at +X, travels +X, doors face platform (-Z)
const train=new THREE.Group();train.position.set(-70,0,6.4);scene.add(train);
(function buildTrain(){
  for(let i=0;i<3;i++){
    const car=new THREE.Group();car.position.set(-i*9.25,0,0);train.add(car);
    box(9.0,2.55,2.8,M(0xdbe2ea,0.45,0.55),0,0.72,0,car);
    box(9.02,0.55,2.82,M(0xdc2626,0.6,0.2),0,-0.18,0,car);
    box(9.02,0.28,2.82,M(0x334155,0.6,0.3),0,1.92,0,car);
    for(let x=-3.6;x<=3.6;x+=1.2){box(0.82,0.72,0.06,M(0x172554,0.25,0.4),x,1.18,-1.43,car);box(0.82,0.72,0.06,M(0x172554,0.25,0.4),x,1.18,1.43,car);}
    [-2.7,0,2.7].forEach(x=>{box(1.15,1.95,0.07,M(0x94a3b8,0.45,0.6),x,0.48,-1.44,car);box(0.05,1.95,0.09,M(0x334155,0.5,0.5),x,0.48,-1.46,car);});
    const dest=new THREE.Mesh(new THREE.PlaneGeometry(3.4,0.62),new THREE.MeshBasicMaterial({map:signTexture(["海濱  Harbourfront"],"#111827","#ffffff","#dc2626")}));
    dest.position.set(0,1.68,-1.48);dest.rotation.y=Math.PI;car.add(dest);
    if(i===0){box(0.35,2.2,2.55,M(0x475569,0.5,0.5),4.62,0.62,0,car);box(0.08,0.8,1.7,M(0x172554,0.25,0.4),4.82,1.2,0,car);cyl(0.13,0.13,0.08,new THREE.MeshBasicMaterial({color:0xfff6d8}),4.84,0.25,-0.75,car).rotation.z=Math.PI/2;cyl(0.13,0.13,0.08,new THREE.MeshBasicMaterial({color:0xfff6d8}),4.84,0.25,0.75,car).rotation.z=Math.PI/2;}
  }
})();
// database asset: generic fare gate pair (id 244); signage is procedural in-scene
loadNorm(ASSETS.gate,1.15).then(g=>{if(g){g.position.set(-20.5,0,3.4);g.rotation.y=Math.PI/2;scene.add(g);}});
// generic card readers are part of the fare-gate geometry

// ---------- NPCs ----------
const SKIN=[0xf2c49b,0xe0a878,0xc98a5e,0xf7d7b5];
const SHIRT=[0x2563eb,0xdc2626,0x16a34a,0xf59e0b,0x9333ea,0xec4899,0x0ea5e9,0xf97316,0x334155,0xeab308];
const HAIR=[0x1f2937,0x111827,0x4a2c14,0x6b7280,0x78350f];
function makePerson(shirt,staff){
  const g=new THREE.Group();
  const skin=M(SKIN[Math.floor(Math.random()*SKIN.length)],0.8);
  const top=M(staff?0x1d4ed8:shirt,0.85), pants=M(staff?0x1e3a8a:[0x334155,0x111827,0x57534e,0x1e40af][Math.floor(Math.random()*4)],0.9);
  const legL=box(0.17,0.78,0.2,pants,-0.12,0.39,0,g), legR=box(0.17,0.78,0.2,pants,0.12,0.39,0,g);
  const torso=new THREE.Mesh(new THREE.CapsuleGeometry(0.27,0.5,6,14),top);torso.position.y=1.12;torso.castShadow=true;g.add(torso);
  if(staff)box(0.56,0.16,0.56,M(0xfacc15,0.8),0,1.28,0,g); // hi-vis band
  const armL=box(0.13,0.62,0.15,top,-0.4,1.12,0,g), armR=box(0.13,0.62,0.15,top,0.4,1.12,0,g);
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.21,20,16),skin);head.position.y=1.72;head.castShadow=true;g.add(head);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(0.215,20,12,0,Math.PI*2,0,Math.PI*0.55),M(HAIR[Math.floor(Math.random()*HAIR.length)],0.95));
  hair.position.y=1.76;g.add(hair);
  if(staff){cyl(0.23,0.23,0.09,M(0x1e3a8a,0.8),0,1.9,0,g);box(0.3,0.04,0.22,M(0x1e3a8a,0.8),0,1.86,0.24,g);}
  if(Math.random()<0.55)box(0.34,0.45,0.16,M(SHIRT[Math.floor(Math.random()*SHIRT.length)],0.9),0,1.18,-0.34,g); // backpack
  g.userData={legL,legR,armL,armR,head};
  return g;
}
const BUMP_LINES=["唔該睇路呀！","喂！撞到我喎","小心啲啦","趕住投胎呀？","哎吔！","唔好意思……你先啦","月台咁闊都要撞？"];
const THROW_LINES=["邊個掟我呀！","有冇搞錯呀！","報警啦！","我件衫呀！","掟嘢？黐線㗎？"];
const EAT_LINES=["車站唔准飲食㗎","喂，唔好喺度食嘢啦","陣間俾職員捉㗎"];
const npcs=[];
// Kenney Mini Characters 2.0 CC0 rigged low-poly NPCs (HK3D 259-264), ~130KB each, capsule fallback until loaded
const NPC_TYPES=[
  {key:"student",h:1.62,mh:0.72},{key:"office",h:1.72,mh:0.72},{key:"auntie",h:1.58,mh:0.72},
  {key:"elderly",h:1.65,mh:0.66},{key:"tourist",h:1.70,mh:0.78}];
const npcTemplates={};
function loadNpcTemplate(type){
  loader.load(R2+"hk-npc-"+type.key+"-kenney.glb?v=kenney1",gltf=>{
    const o=gltf.scene;
    const s=type.h/type.mh; // scale by character height, not prop-inclusive bbox (feet stay on ground)
    npcTemplates[type.key]={scene:o,animations:gltf.animations,scale:s,minY:0};
    for(const n of npcs)if(n.type===type.key&&!n.mixer)attachNpcModel(n);
  },undefined,()=>{});
}
function attachNpcModel(n){
  const t=npcTemplates[n.type];if(!t)return;
  const model=skeletonClone(t.scene);
  model.scale.setScalar(t.scale);
  model.position.y=-t.minY*t.scale;
  model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=false;o.frustumCulled=false;}});
  n.g.clear();n.g.add(model);n.model=model;
  if(t.animations&&t.animations.length){
    n.mixer=new THREE.AnimationMixer(model);
    const walkClip=t.animations.find(a=>a.name==="walk")||t.animations[0];
    const idleClip=t.animations.find(a=>a.name==="idle");
    n.walkAction=n.mixer.clipAction(walkClip);
    n.idleAction=idleClip?n.mixer.clipAction(idleClip):null;
    n.walkAction.play();
    if(n.idleAction){n.idleAction.play();n.idleAction.setEffectiveWeight(0);}
    n.mixer.setTime(n.phase%1);
  }
}
for(let i=0;i<14;i++){
  const staff=i===0;
  const g=makePerson(SHIRT[i%SHIRT.length],staff);
  const lane=staff?2.2:(-3.4+Math.random()*6.2);
  const npc={g,staff,type:staff?"staff":NPC_TYPES[(i-1)%NPC_TYPES.length].key,
    x:-22+Math.random()*44,z:lane,dir:Math.random()<0.5?1:-1,
    speed:staff?0.7:0.9+Math.random()*0.9,phase:Math.random()*10,cool:0,react:0,stand:Math.random()<0.25,mixer:null,walkAction:null,model:null};
  if(npc.stand&&!staff){npc.z=2.6+Math.random()*0.5;npc.dir=0;}
  g.position.set(npc.x,0,npc.z);scene.add(g);npcs.push(npc);
}
NPC_TYPES.concat([{key:"staff",h:1.72,mh:0.79}]).forEach(loadNpcTemplate);
const bubbles=[$("bub0"),$("bub1"),$("bub2")];let bubIdx=0;
const activeBubbles=[];
function say(npc,text){
  const el=bubbles[bubIdx++%3];el.textContent=(npc.staff?"職員：":"")+text;el.style.opacity=1;
  const rec={el,npc,until:performance.now()+2400};
  const old=activeBubbles.findIndex(b=>b.el===el);if(old>=0)activeBubbles.splice(old,1);
  activeBubbles.push(rec);
}
const pick=a=>a[Math.floor(Math.random()*a.length)];

// ---------- hand item ----------
const hand=new THREE.Group();camera.add(hand);scene.add(camera);
hand.position.set(0.34,-0.34,-0.62);hand.rotation.set(0.25,-0.2,0);
(function buildHand(){
  const skin=M(0xf2c49b,0.75);
  const palm=box(0.13,0.05,0.16,skin,0,-0.045,0.02,hand);
  for(let i=0;i<4;i++){const f=box(0.028,0.035,0.11,skin,-0.048+i*0.032,-0.015,-0.06,hand);f.rotation.x=-0.7;}
  const thumb=box(0.032,0.04,0.1,skin,0.075,-0.01,-0.02,hand);thumb.rotation.z=0.6;thumb.rotation.x=-0.4;
  const sleeve=box(0.15,0.13,0.22,M(0x2563eb,0.9),0.01,-0.06,0.2,hand);
})();
const itemHolder=new THREE.Group();itemHolder.position.set(0,0.01,-0.03);hand.add(itemHolder);
let itemKind="tart",itemMesh=null,itemScale=1;
function setItem(kind){
  itemKind=kind;itemScale=1;
  while(itemHolder.children.length)itemHolder.remove(itemHolder.children[0]);
  $("itemTag").textContent="手拎："+(kind==="tart"?"蛋撻":"奶茶");
  loadNorm(kind==="tart"?ASSETS.tart:ASSETS.tea,kind==="tart"?0.11:0.17).then(m=>{
    if(itemKind!==kind)return;
    if(m){itemMesh=m;itemHolder.add(m);}
    else{ // fallback procedural
      const g=new THREE.Group();
      if(kind==="tart"){cyl(0.055,0.04,0.035,M(0xd97706,0.8),0,0.02,0,g);cyl(0.048,0.048,0.012,M(0xfbbf24,0.6),0,0.042,0,g);}
      else{cyl(0.04,0.032,0.11,M(0xf8fafc,0.6),0,0.055,0,g);cyl(0.038,0.038,0.02,M(0xb45309,0.5),0,0.105,0,g);}
      itemMesh=g;itemHolder.add(g);
    }
  });
}
setItem("tart");

// ---------- audio (synth) ----------
const beep=(f,t0,dur,type,gain)=>UI.beep(f,t0,dur,type,gain);
const chime=()=>UI.chime();
const thud=()=>UI.thud();
const splat=()=>UI.splat();

// ---------- game state ----------
let score=0,playing=false,eatAnim=0,throwCool=0;
const projectiles=[];
function addScore(n,why){
  score=Math.max(0,score+n);$("score").textContent=score;
  const stars=Math.min(5,Math.floor(score/4));
  $("stars").textContent="★".repeat(stars)+"☆".repeat(5-stars);
  if(why)toast(why,"混亂值 "+score+(stars?" · "+"★".repeat(stars):""));
}
function nearestNpc(maxD){
  let best=null,bd=maxD;
  for(const n of npcs){const d=Math.hypot(n.x-player.pos.x,n.z-player.pos.z);if(d<bd){bd=d;best=n;}}
  return best;
}
function doSwap(){setItem(itemKind==="tart"?"tea":"tart");toast(itemKind==="tart"?"換咗蛋撻":"換咗奶茶","");}
function doEat(){
  if(!playing||eatAnim>0)return;eatAnim=1;
  itemScale=Math.max(0.25,itemScale-0.3);itemHolder.scale.setScalar(itemScale);
  beep(500,0,0.1,"triangle",0.06);beep(380,0.12,0.12,"triangle",0.06);
  const staff=npcs[0];const dStaff=Math.hypot(staff.x-player.pos.x,staff.z-player.pos.z);
  if(dStaff<9){say(staff,"先生／小姐，車站範圍唔准飲食");UI.noEating();addScore(2,"俾職員警告！");}
  else{const n=nearestNpc(6);if(n){say(n,pick(EAT_LINES));UI.noEating();}addScore(1,"偷食成功");}
  if(itemScale<=0.26)setTimeout(()=>{setItem(itemKind);toast("食晒，自動補貨","");},700);
}
function doThrow(){
  if(!playing||throwCool>0)return;throwCool=0.9;
  const dir=new THREE.Vector3();camera.getWorldDirection(dir);
  const g=new THREE.Group();
  if(itemKind==="tart"){cyl(0.09,0.065,0.06,M(0xd97706,0.8),0,0,0,g);cyl(0.08,0.08,0.02,M(0xfbbf24,0.6),0,0.035,0,g);}
  else{cyl(0.06,0.05,0.17,M(0xf8fafc,0.6),0,0,0,g);cyl(0.058,0.058,0.03,M(0xb45309,0.5),0,0.08,0,g);}
  g.position.copy(player.pos).add(new THREE.Vector3(dir.x*0.5,-0.15,dir.z*0.5));
  scene.add(g);
  projectiles.push({g,vel:new THREE.Vector3(dir.x*11,3.2+dir.y*6,dir.z*11),spin:Math.random()*10+6,life:4});
  itemHolder.visible=false;setTimeout(()=>{itemHolder.visible=true;itemScale=1;itemHolder.scale.setScalar(1);},650);
  beep(700,0,0.12,"sine",0.05);
}

// ---------- controls ----------
const keys={};
addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true;});
addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=false;});
addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});

function onPlay(){playing=true;toast("歡迎嚟到星光站","拎住蛋撻，小心啲行");}
UI.handlers={onPlay:onPlay,onAction:function(a){
  if(a==="throw")doThrow();else if(a==="eat")doEat();else if(a==="swap")doSwap();
}};
UI.ready=true;
if(UI.playing)onPlay();
while(UI.queue.length){const a=UI.queue.shift();UI.handlers.onAction(a);}

// ---------- loop ----------
const clock=new THREE.Clock();let trainT=0,bobT=0,prevTrainT=0,gateCool=0;
const V=new THREE.Vector3();
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),0.05);const t=clock.elapsedTime;
  // movement
  playing=UI.playing;
  if(UI.lookDX||UI.lookDY){player.yaw-=UI.lookDX*0.0042;player.pitch=Math.max(-1.1,Math.min(1.1,player.pitch-UI.lookDY*0.0042));UI.lookDX=0;UI.lookDY=0;}
  let mx=UI.joyVec.x,mz=UI.joyVec.y;
  if(keys["w"]||keys["arrowup"])mz-=1;if(keys["s"]||keys["arrowdown"])mz+=1;
  if(keys["a"]||keys["arrowleft"])mx-=1;if(keys["d"]||keys["arrowright"])mx+=1;
  const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml;}
  const speed=(keys["shift"]?5.2:3.1);
  const sin=Math.sin(player.yaw),cos=Math.cos(player.yaw);
  const vx=(-sin*-mz+cos*mx)*speed, vz=(-cos*-mz-sin*mx)*speed;
  if(playing){player.pos.x+=vx*dt;player.pos.z+=vz*dt;}
  player.pos.x=Math.max(-24.5,Math.min(25.5,player.pos.x));
  player.pos.z=Math.max(-6.9,Math.min(3.95,player.pos.z));
  for(const c of colliders){
    const dx=player.pos.x-c.x,dz=player.pos.z-c.z;const d=Math.hypot(dx,dz);
    if(d<c.r&&d>0.001){player.pos.x=c.x+dx/d*c.r;player.pos.z=c.z+dz/d*c.r;}
  }
  const moving=Math.hypot(vx,vz)>0.4&&playing;
  bobT+=dt*(moving?9:2);
  camera.position.set(player.pos.x,player.pos.y+Math.sin(bobT)*0.035,player.pos.z);
  camera.rotation.order="YXZ";camera.rotation.y=player.yaw;camera.rotation.x=player.pitch;
  // hand bob + eat anim
  if(eatAnim>0)eatAnim=Math.max(0,eatAnim-dt*1.6);
  const eatK=eatAnim>0?Math.sin((1-eatAnim)*Math.PI):0;
  hand.position.set(0.34-eatK*0.3,-0.34+eatK*0.24+Math.sin(bobT*0.9)*0.012,-0.62+eatK*0.18);
  hand.rotation.x=0.25-eatK*0.5;
  if(throwCool>0)throwCool-=dt;
  // NPCs
  for(const n of npcs){
    if(n.cool>0)n.cool-=dt;
    if(n.react>0){n.react-=dt;}
    else if(n.dir!==0){
      n.x+=n.dir*n.speed*dt;
      if(n.x>25){n.dir=-1;}if(n.x<-24){n.dir=1;}
    }
    const walk=n.dir!==0&&n.react<=0;
    const ph=t*7+n.phase;
    n.g.position.set(n.x,walk?Math.abs(Math.sin(ph))*0.045:0,n.z);
    n.g.rotation.y=n.react>0?n.g.rotation.y:(n.dir===0?Math.PI:(n.dir>0?Math.PI/2:-Math.PI/2));
    if(n.mixer){
      if(walk){n.walkAction.paused=false;n.walkAction.timeScale=n.speed/1.0;
        n.walkAction.setEffectiveWeight(1);if(n.idleAction)n.idleAction.setEffectiveWeight(0);
        n.mixer.update(dt);}
      else if(n.react>0){n.walkAction.paused=false;n.mixer.update(dt*0.25);}
      else{n.walkAction.setEffectiveWeight(0);
        if(n.idleAction){n.idleAction.paused=false;n.idleAction.setEffectiveWeight(1);}
        n.mixer.update(dt);}
    }else{
      const u=n.g.userData;
      if(u.legL){u.legL.rotation.x=walk?Math.sin(ph)*0.55:0;u.legR.rotation.x=walk?-Math.sin(ph)*0.55:0;
      u.armL.rotation.x=walk?-Math.sin(ph)*0.45:(n.react>0?-2.4:0);
      u.armR.rotation.x=walk?Math.sin(ph)*0.45:(n.react>0?-2.4:0);}
    }
    // bump
    if(playing&&moving&&n.cool<=0){
      const d=Math.hypot(n.x-player.pos.x,n.z-player.pos.z);
      if(d<0.78){
        n.cool=2.6;n.react=1.1;n.g.rotation.y=Math.atan2(player.pos.x-n.x,player.pos.z-n.z);
        n.x+=Math.sign(n.x-player.pos.x||1)*0.35;
        say(n,n.staff?"小心啲，唔好喺月台跑":pick(BUMP_LINES));thud();
        addScore(n.staff?2:1,n.staff?"撞到職員！":"撞到乘客！");
      }
    }
  }
  // projectiles
  for(let i=projectiles.length-1;i>=0;i--){
    const p=projectiles[i];p.life-=dt;p.vel.y-=9.8*dt;
    p.g.position.addScaledVector(p.vel,dt);p.g.rotation.x+=p.spin*dt;p.g.rotation.z+=p.spin*0.7*dt;
    let dead=p.life<=0;
    if(p.g.position.y<0.05){p.g.position.y=0.05;splat();toast("掟咗落地","清潔姐姐望住你");addScore(1);dead=true;
      setTimeout(()=>scene.remove(p.g),2500);projectiles.splice(i,1);continue;}
    for(const n of npcs){
      if(Math.hypot(n.x-p.g.position.x,n.z-p.g.position.z)<0.55&&p.g.position.y>0.5&&p.g.position.y<2.1){
        n.react=1.6;n.cool=3;n.g.rotation.y=Math.atan2(player.pos.x-n.x,player.pos.z-n.z);
        say(n,n.staff?"掟嘢係犯法㗎！":pick(THROW_LINES));splat();
        addScore(n.staff?5:3,n.staff?"掟中職員！！":"掟中乘客！");
        scene.remove(p.g);dead=true;break;
      }
    }
    if(dead&&projectiles[i]===p){scene.remove(p.g);projectiles.splice(i,1);}
  }
  // train loop: arrive, dwell, depart
  prevTrainT=trainT;trainT=(trainT+dt)%26;
  let tx;
  if(trainT<7){const k=trainT/7;tx=-72+72*(1-Math.pow(1-k,3));}
  else if(trainT<15){tx=0;}
  else if(trainT<21){const k=(trainT-15)/6;tx=72*k*k;}
  else tx=-72;
  train.position.x=tx;
  if(playing&&prevTrainT<trainT){
    const crossed=function(mark){return prevTrainT<mark&&trainT>=mark;};
    if(crossed(4.2))UI.arrival();
    if(crossed(7)){UI.doorOpen();toast("列車到站","叮噹叮噹，請先讓乘客落車");}
    if(crossed(11.5)){UI.doorClose();toast("車門即將關閉","請勿靠近車門");}
    if(crossed(15))UI.rumble(3);
  }
  if(gateCool>0)gateCool-=dt;
  if(playing&&gateCool<=0&&player.pos.x<-18.6&&player.pos.z>-5.6&&player.pos.z<2.6){
    gateCool=5;UI.gateBeep();toast("嘟！","拍卡入閘");
  }
  // bubbles projection
  const now=performance.now();
  for(let i=activeBubbles.length-1;i>=0;i--){
    const b=activeBubbles[i];
    if(now>b.until){b.el.style.opacity=0;activeBubbles.splice(i,1);continue;}
    V.set(b.npc.x,2.15,b.npc.z).project(camera);
    if(V.z>1||V.x<-1.1||V.x>1.1){b.el.style.opacity=0;continue;}
    b.el.style.opacity=1;
    b.el.style.left=((V.x*0.5+0.5)*innerWidth)+"px";
    b.el.style.top=((-V.y*0.5+0.5)*innerHeight)+"px";
  }
  renderer.render(scene,camera);
}
animate();
window.__metroSim={scene,camera,player,npcs,addScore,version:"metro-sim-v3-kenney-npc"};
</script>
</body>
</html>
`;
const GO_CHANNELS=["rednote","threads","youtube","x","bilibili","instagram","facebook","whatsapp","telegram","reddit","tiktok","douyin","wechat","linkedin","producthunt","indiehackers","hackernews","direct"];
export default { async fetch(request,env,ctx){
 const url=new URL(request.url);
 const site=env.SITE_ORIGIN||url.origin;
 const scriptValue=value=>JSON.stringify(value).replaceAll("<","\\u003c");
 const configure=html=>html
   .replaceAll(SITE,()=>site)
   .replaceAll(API_BASE,()=>url.origin)
   .replaceAll(new URL(API_BASE).host,()=>url.host)
   .replaceAll('"__HK3D_LINKED_ASSET_ORIGIN__"',()=>scriptValue(env.LINKED_ASSET_ORIGIN||""))
   .replaceAll('"https://glimpse-oich6w.authgear.cloud"',()=>scriptValue(env.AUTHGEAR_ISSUER||""))
   .replaceAll('"18324f953fd630b9"',()=>scriptValue(env.AUTHGEAR_CLIENT_ID||""))
   .replaceAll('["taigu3103@gmail.com"]',()=>scriptValue((env.ADMIN_EMAILS||"").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean)));
 if(url.pathname==="/api"||url.pathname.startsWith("/api/")||url.pathname==="/mcp"||
    url.pathname==="/openapi.json"||url.pathname.startsWith("/media/"))return env.API.fetch(request);
 if(url.pathname==="/go"||url.pathname.startsWith("/go/")){
   const parts=url.pathname.split("/").filter(Boolean);
   const channel=String(parts[1]||"").toLowerCase();
   if(!GO_CHANNELS.includes(channel))return new Response("Unknown channel. Use /go/rednote, /go/threads, /go/youtube, /go/x, /go/bilibili ...",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex,nofollow"}});
   const destRaw=String(parts[2]||url.searchParams.get("to")||"temple").toLowerCase();
   let destPath="/temple",destination="temple";
   if(destRaw==="home"){destPath="/";destination="home";}
   else if(destRaw==="create"||destRaw==="connect"||destRaw==="submit"){destPath="/"+destRaw;destination=destRaw;}
   else if(destRaw==="metro-sim"||destRaw==="mtr-sim"){destPath="/metro-sim?play=1&v=metro4";destination="metro-sim";}
   else if(/^object-\d+$/.test(destRaw)){destPath="/?object="+destRaw.slice(7);destination=destRaw;}
   else if(destRaw!=="temple")return new Response("Unknown destination. Use temple, home, create, connect, submit, metro-sim or object-<id>.",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex,nofollow"}});
   const campaign=(String(url.searchParams.get("c")||destination).toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,48))||destination;
   const target=new URL(site+destPath);
   target.searchParams.set("utm_source",channel);
   target.searchParams.set("utm_medium","social");
   target.searchParams.set("utm_campaign",campaign);
   if(destination!=="temple")target.searchParams.set("utm_content",destination);
   const lang=url.searchParams.get("lang");
   if(["en","zh-Hant","zh-Hans"].includes(lang))target.searchParams.set("lang",lang);
   if(destination==="temple"){
     for(const k of ["stick","fortune"]){const v=url.searchParams.get(k);if(v&&/^\d+$/.test(v))target.searchParams.set(k,v);}
   }
   const ua=String(request.headers.get("User-Agent")||"").toLowerCase();
   const isBot=/bot|crawler|spider|preview|facebookexternalhit|twitterbot|slackbot|discordbot|telegrambot|whatsapp/.test(ua);
   if(request.method==="GET"&&!isBot){
     const log=async()=>{try{
       await env.API.countAttribution({channel,campaign,destination});
     }catch(e){}};
     if(ctx&&ctx.waitUntil)ctx.waitUntil(log());else await log();
   }
   return new Response(null,{status:302,headers:{Location:target.toString(),"Cache-Control":"no-store","X-Robots-Tag":"noindex,nofollow","Referrer-Policy":"no-referrer"}});
 }
 if(url.pathname==="/robots.txt")return new Response("User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /create\nDisallow: /vibe\nDisallow: /submit\nDisallow: /go/\nSitemap: "+site+"/sitemap.xml\n",{headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"public, max-age=86400"}});
 if(url.pathname==="/terms"||url.pathname==="/privacy")return legalPage(url.pathname.slice(1),SEO[url.searchParams.get("lang")]?url.searchParams.get("lang"):"en",site);
 if(url.pathname==="/vibe"||url.pathname==="/create"){
   const lang=url.searchParams.get("lang");
   const html=Object.hasOwn(VIBE_HEADINGS,lang)?CREATE_HTML
     .replace('<html lang="zh-Hant">','<html lang="'+lang+'">')
     .replace(/<title>[^<]*<\/title>/,"<title>"+VIBE_HEADINGS[lang]+" · HK3D</title>"):CREATE_HTML;
   return new Response(configure(html),{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex,nofollow"}});
 }
 if(url.pathname==="/mtr-sim"){const u=new URL(url);u.pathname="/metro-sim";u.searchParams.set("v","metro2");return new Response(null,{status:302,headers:{Location:u.toString(),"Cache-Control":"no-store"}});} if(url.pathname==="/metro-sim")return new Response(configure(MTR_SIM_HTML),{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, max-age=0","Pragma":"no-cache","Expires":"0"}});
 if(url.pathname==="/temple")return new Response(configure(TEMPLE_HTML),{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"}});
 if(url.pathname==="/connect")return new Response(configure(CONNECT_HTML),{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=3600"}});
 if(url.pathname==="/api-docs")return new Response(configure(API_DOCS_HTML),{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=3600"}});
 const objects=await getObjects(env);
 if(url.pathname==="/sitemap.xml"){
   const lm=o=>{const d=String((o&&(o.updated_at||o.created_at))||"").slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(d)?d:null;};
   const latest=objects.map(lm).filter(Boolean).sort().pop()||null;
   const alt=base=>["en","zh-Hant","zh-Hans"].map(l=>'<xhtml:link rel="alternate" hreflang="'+l+'" href="'+escHtml(base+(base.includes("?")?"&":"?")+"lang="+l)+'"/>').join("")+'<xhtml:link rel="alternate" hreflang="x-default" href="'+escHtml(base)+'"/>';
   const entry=(loc,lastmod,alts,img)=>"<url><loc>"+escHtml(loc)+"</loc>"+(lastmod?"<lastmod>"+lastmod+"</lastmod>":"")+(alts||"")+(img?"<image:image><image:loc>"+escHtml(img)+"</image:loc></image:image>":"")+"</url>";
   const entries=[
     entry(site+"/",latest,alt(site+"/"),OG_IMG),
     entry(site+"/?lang=zh-Hant",latest,alt(site+"/")),
     entry(site+"/?lang=zh-Hans",latest,alt(site+"/")),
     entry(site+"/temple",latest,null,"https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/hk-temple-preview.jpg?v=batch2"),
     entry(site+"/metro-sim",latest,null,"https://pub-2c45e4f6777846ffb284332e31701a91.r2.dev/previews/hk-mtr-platform-sign-preview.jpg?v=metro1"),entry(site+"/api-docs",latest),entry(site+"/connect",latest),
     entry(site+"/terms?lang=en",null,alt(site+"/terms")),entry(site+"/terms?lang=zh-Hant",null,alt(site+"/terms")),entry(site+"/terms?lang=zh-Hans",null,alt(site+"/terms")),
     entry(site+"/privacy?lang=en",null,alt(site+"/privacy")),entry(site+"/privacy?lang=zh-Hant",null,alt(site+"/privacy")),entry(site+"/privacy?lang=zh-Hans",null,alt(site+"/privacy")),
     ...objects.flatMap(o=>{const base=site+"/?object="+o.id;return [entry(base,lm(o),alt(base),o.thumbnail_url),entry(base+"&lang=zh-Hant",lm(o),alt(base),o.thumbnail_url),entry(base+"&lang=zh-Hans",lm(o),alt(base),o.thumbnail_url)];})
   ];
   const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+entries.join("\n")+"\n</urlset>\n";
   return new Response(xml,{headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"public, max-age=3600, s-maxage=3600"}});
 }
 if(url.pathname!=="/"&&url.pathname!=="/index.html"&&url.pathname!=="/admin"&&url.pathname!=="/submit")return new Response("Not found",{status:404,headers:{"Content-Type":"text/plain","Cache-Control":"no-store"}});
 const lang=SEO[url.searchParams.get("lang")]?url.searchParams.get("lang"):"en";
 const oid=url.searchParams.get("object");
 const obj=oid?objects.find(o=>String(o.id)===oid):null;
 if(oid&&!obj&&objects.length)return new Response('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>Asset not found — Hong Kong 3D Asset Database</title></head><body style="font-family:system-ui;padding:48px 24px;max-width:720px;margin:auto"><h1>Asset not found</h1><p>This 3D asset does not exist or was removed.</p><p><a href="/">Browse all Hong Kong 3D assets</a> · <a href="/temple">Tin Hau Temple fortune</a></p></body></html>',{status:404,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=300","X-Robots-Tag":"noindex, nofollow"}});
 let title=SEO[lang].title,desc=SEO[lang].desc,img=OG_IMG;
 let canonical=site+"/?lang="+lang;
 if(obj){
   const name=lang==="en"?obj.name:(obj.title_zh||obj.name);
   title=name+" — "+(lang==="en"?"Hong Kong 3D Asset Database":lang==="zh-Hant"?"香港 3D 資產資料庫":"香港 3D 资产资料库");
   const legacyDesc=LEGACY_NAMES[obj.id]===obj.name?{33:"Real Object Capture scan of a cha chaan teng milk tea cup, cleaned and downloadable as GLB and USDZ.",34:"Stylised 3D reconstruction of a Hong Kong Fire Services rescue truck F2541 from 6 photos."}[obj.id]:"";
   desc=(legacyDesc||obj.description||desc).slice(0,300);
   img=obj.thumbnail_url||OG_IMG;
   canonical=site+"/?object="+obj.id+"&lang="+lang;
 }
 const altImg=obj?escHtml(lang==="en"?obj.name:(obj.title_zh||obj.name)):"Black & White milk tea cup 3D scan";
 const jsonld=obj?{"@context":"https://schema.org","@graph":[
   {"@type":"3DModel",name:lang==="en"?obj.name:(obj.title_zh||obj.name),alternateName:obj.name,description:desc,image:img,url:canonical,encodingFormat:"model/gltf-binary",inLanguage:lang,keywords:[obj.category,...String(obj.themes||"").split(",").filter(Boolean),...String(obj.tags||"").split(",").map(x=>x.trim()).filter(Boolean)].join(", "),creator:obj.author?{"@type":"Person",name:obj.author}:undefined,dateModified:String(obj.updated_at||"").slice(0,10)||undefined,isPartOf:{"@type":"CollectionPage",name:"Hong Kong 3D Asset Database",url:site+"/"}},
   {"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Hong Kong 3D Asset Database",item:site+"/"},{"@type":"ListItem",position:2,name:obj.category||"assets",item:site+"/?lang="+lang},{"@type":"ListItem",position:3,name:lang==="en"?obj.name:(obj.title_zh||obj.name),item:canonical}]}]}
  :{"@context":"https://schema.org","@graph":[{"@type":"WebSite",name:"Hong Kong 3D Asset Database",alternateName:"香港 3D 資產資料庫",url:site+"/",inLanguage:["en","zh-Hant","zh-Hans"],publisher:{"@type":"Organization",name:"Hong Kong 3D Asset Database",url:site+"/",email:"taigu3103@gmail.com"}},{"@type":"CollectionPage",name:SEO[lang].title,description:SEO[lang].desc,url:canonical,inLanguage:lang,mainEntity:{"@type":"ItemList",name:"Hong Kong 3D assets",numberOfItems:objects.length,itemListElement:objects.map((o,i)=>({"@type":"ListItem",position:i+1,url:site+"/?object="+o.id,name:o.name}))}}]};
 const meta=[
  '<link rel="canonical" href="'+canonical+'">',
  '<link rel="alternate" hreflang="en" href="'+site+'/?'+(obj?"object="+obj.id+"&":"")+'lang=en">',
  '<link rel="alternate" hreflang="zh-Hant" href="'+site+'/?'+(obj?"object="+obj.id+"&":"")+'lang=zh-Hant">',
  '<link rel="alternate" hreflang="zh-Hans" href="'+site+'/?'+(obj?"object="+obj.id+"&":"")+'lang=zh-Hans">',
  '<link rel="alternate" hreflang="x-default" href="'+site+'/'+(obj?"?object="+obj.id:"")+'">',
  '<meta property="og:type" content="website">',
  '<meta property="og:site_name" content="Hong Kong 3D Asset Database">',
  '<meta property="og:title" content="'+escHtml(title)+'">',
  '<meta property="og:description" content="'+escHtml(desc)+'">',
  '<meta property="og:url" content="'+canonical+'">',
  '<meta property="og:image" content="'+escHtml(img)+'">',
  '<meta property="og:image:alt" content="'+altImg+'">',
  '<meta property="og:locale" content="'+(lang==="en"?"en_US":lang==="zh-Hant"?"zh_HK":"zh_CN")+'">',
  '<meta name="twitter:card" content="summary_large_image">',
  '<meta name="twitter:title" content="'+escHtml(title)+'">',
  '<meta name="twitter:description" content="'+escHtml(desc)+'">',
  '<meta name="twitter:image" content="'+escHtml(img)+'">',
  '<meta name="twitter:image:alt" content="'+altImg+'">',
  '<script type="application/ld+json">'+JSON.stringify(jsonld).replace(/</g,"\\u003c")+'<\/script>'
 ].join("\n");
 let html=configure(HTML).replace("<!--SEO_META-->",meta)
   .replace('content="index,follow"',url.pathname==="/admin"||url.pathname==="/submit"?'content="noindex,nofollow"':'content="index,follow"')
   .replace(/<title>[^<]*<\/title>/,"<title>"+escHtml(title)+"</title>")
   .replace(/(<meta name="description" id="metaDesc" content=")[^"]*(")/,"$1"+escHtml(desc)+"$2")
   .replace('<html lang="en">','<html lang="'+lang+'">')
   .replace("</style></head><body>","</style></head><body"+(url.pathname==="/admin"?' class="admin-page"':"")+">");
 const isAdminPage=url.pathname==="/admin";
 if(!isAdminPage&&url.pathname!=="/submit"&&objects.length){
   const hero=obj?{a:lang==="en"?obj.name:(obj.title_zh||obj.name),b:lang==="en"?"3D model":lang==="zh-Hant"?"3D 模型":"3D 模型",sub:desc}
     :lang==="zh-Hant"?{a:"搵你要嘅",b:"3D 資產",sub:SEO[lang].desc}
     :lang==="zh-Hans"?{a:"找到你想要的",b:"3D 资产",sub:SEO[lang].desc}
     :{a:"Find the 3D asset",b:"you want.",sub:SEO[lang].desc};
   const browseLabel=lang==="en"?"Browse all "+objects.length+" Hong Kong 3D assets":lang==="zh-Hant"?"瀏覽全部 "+objects.length+" 件香港 3D 資產":"浏览全部 "+objects.length+" 件香港 3D 资产";
   const browse='<section style="max-width:1100px;margin:auto;padding:0 24px 40px"><details><summary style="cursor:pointer;font-weight:700;color:#2563eb">'+escHtml(browseLabel)+'</summary><nav aria-label="'+escHtml(browseLabel)+'" style="columns:3 220px;column-gap:28px;margin-top:14px;font-size:14px;line-height:2">'
     +objects.map(o=>'<a style="display:block;color:#334155;text-decoration:none" href="/?object='+o.id+'&lang='+lang+'">'+escHtml(lang==="en"?o.name:(o.title_zh||o.name))+'</a>').join("")
     +'</nav><p style="font-size:14px"><a href="/metro-sim?play=1&v=metro4">地鐵模擬器 Metro Simulator</a> · <a href="/temple">天后廟求籤 Tin Hau Temple fortune</a> · <a href="/connect">Connect your AI agent</a> · <a href="/api-docs">API</a></p></details></section>';
   html=html.replace('<span id="h1a"></span>','<span id="h1a">'+escHtml(hero.a)+'</span>')
     .replace('<span class="blue" id="h1b"></span>','<span class="blue" id="h1b">'+escHtml(hero.b)+'</span>')
     .replace('<p class="sub" id="sub"></p>','<p class="sub" id="sub">'+escHtml(hero.sub)+'</p>')
     .replace('<footer id="footer"></footer>',browse+'<footer id="footer"></footer>');
 }
 return new Response(html,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":isAdminPage||url.pathname==="/submit"?"no-store":"public, max-age=60, s-maxage=600, stale-while-revalidate=86400",...(isAdminPage?{"X-Robots-Tag":"noindex, nofollow"}:{})}});
} };
