<div align="center">
  <a href="https://hk3d.johnny-co.tech"><img src="docs/banner.svg" width="760" alt="HK3D cube above the Hong Kong harbour skyline"></a>
  <h1>Hong Kong 3D Objects</h1>
  <p>Explore and build 3D models of everyday Hong Kong, from cha chaan teng treasures to MTR trains.</p>
  <p><strong>Live website: <a href="https://hk3d.johnny-co.tech">https://hk3d.johnny-co.tech</a></strong></p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb" alt="MIT license"></a>
    <a href="https://hk3d.johnny-co.tech"><img src="https://img.shields.io/badge/site-live-0f766e" alt="Live site"></a>
    <a href="https://hk3d.johnny-co.tech/api-docs"><img src="https://img.shields.io/badge/API-REST-2563eb" alt="REST API docs"></a>
    <a href="https://hk3d.johnny-co.tech/mcp"><img src="https://img.shields.io/badge/MCP-Streamable%20HTTP-7c3aed" alt="Remote MCP endpoint"></a>
    <a href="https://github.com/1155194577/hk-3d-objects/releases"><img src="https://img.shields.io/github/v/release/1155194577/hk-3d-objects?color=2563eb" alt="Latest release"></a>
    <a href="https://github.com/1155194577/hk-3d-objects/pkgs/npm/hk-3d-objects-mcp"><img src="https://img.shields.io/badge/package-GitHub%20Packages-111827" alt="GitHub Package"></a>
    <a href="https://github.com/1155194577/hk-3d-objects/actions/workflows/submissions.yml"><img src="https://github.com/1155194577/hk-3d-objects/actions/workflows/submissions.yml/badge.svg" alt="Submission tests status"></a>
  </p>
</div>

| [Catalog gallery](https://hk3d.johnny-co.tech/?lang=en) | [Interactive 3D viewer](https://hk3d.johnny-co.tech/?object=34&lang=en) | [Creation studio](https://hk3d.johnny-co.tech/vibe?lang=en) |
| :---: | :---: | :---: |
| [![Gallery with Hong Kong street and culture assets](docs/gallery.webp)](docs/gallery.webp) | [![Interactive viewer showing the F2541 Hong Kong fire rescue truck](docs/viewer.webp)](docs/viewer.webp) | [![Creation studio with the minibus stop sign starter model](docs/creator.webp)](docs/creator.webp) |

**Live demos:** [Gallery](https://hk3d.johnny-co.tech) · [Creation studio](https://hk3d.johnny-co.tech/vibe) · [API docs](https://hk3d.johnny-co.tech/api-docs) · [OpenAPI JSON](https://hk3d.johnny-co.tech/openapi.json) · [MCP endpoint](https://hk3d.johnny-co.tech/mcp)

## 30-second quickstart

**REST API** — public catalog reads do not need a key.

```sh
curl -fsS 'https://hk3d.johnny-co.tech/api/v1/objects?limit=5'
curl -fsSG 'https://hk3d.johnny-co.tech/api/v1/search' --data-urlencode 'q=茶餐廳飲嘢'
```

**Claude Code** — connect to the live catalog over Streamable HTTP:

```sh
claude mcp add --transport http hk-3d-objects https://hk3d.johnny-co.tech/mcp
```

Try asking Claude to find Hong Kong tram models and report their licenses. See the [MCP guide](mcp/README.md) for Cursor, the full tool list, and the dependency-free local stdio package (`@1155194577/hk-3d-objects-mcp` on [GitHub Packages](https://github.com/1155194577/hk-3d-objects/pkgs/npm/hk-3d-objects-mcp)).

**Local development** — with current Node.js LTS and npm. This creates a local-only API config without Workers AI, which otherwise requires Cloudflare credentials even during local development.

```sh
git clone https://github.com/1155194577/hk-3d-objects.git
cd hk-3d-objects
npm ci --prefix web
mkdir -p .wrangler
node -e '
  const fs = require("node:fs");
  const config = JSON.parse(fs.readFileSync("api/wrangler.jsonc", "utf8"));
  delete config.ai;
  config.main = "../api/worker.js";
  fs.writeFileSync(".wrangler/api-local.json", JSON.stringify(config));
'
npx --yes wrangler d1 execute DB -c .wrangler/api-local.json --local --file api/schema.sql --persist-to "$PWD/.wrangler/state"
npx --yes wrangler dev -c web/wrangler.jsonc -c .wrangler/api-local.json --local --infer-origin-from-routes=false --persist-to "$PWD/.wrangler/state"
```

Open [localhost:8787](http://localhost:8787) or call [the local catalog API](http://localhost:8787/api/v1/objects?limit=5). The local database starts empty; the live quickstart hits the populated catalog.

## Features

| Feature | What you can do |
| --- | --- |
| Trilingual catalog | Browse in English, Traditional Chinese, or Simplified Chinese; filter by category or theme, or search in everyday language. |
| In-browser 3D | Orbit and zoom GLB models and open a shareable asset link. |
| Show code | Copy an embed snippet or the public preview GLB URL; copy parametric JSON when the model includes it. |
| Live creation studio | Start with a template, adjust model parts, and export a GLB or submit it to the catalog. |
| REST + MCP | Look up assets, search by keyword or natural language, read comments, and submit models from scripts or AI clients. |
| Community contributions | Submit a GLB for human review. Posting comments and downloading catalog models require an approved account. |

`POST /api/v1/submissions` accepts an optional `source_spec` JSON object as a multipart text field. The `/vibe` studio includes it automatically; it becomes public only after approval.

The gallery exposes permanent URLs at `/objects/<id>` and `/category/<category>`. Append `?lang=zh-Hant` or `?lang=zh-Hans` to switch from English. Existing `/?object=<id>` links still work and advertise the new canonical URL. The sitemap at `/sitemap.xml` is generated from the live catalog.

Submissions accept self-contained GLB v2 models (20 MiB) and optional
JPG/PNG/WebP previews (5 MiB). Public uploads share a five-attempt rolling
hourly IP quota across REST and remote MCP; signed-in creator uploads are
additionally limited by account. Remote MCP accepts GLB URLs only from the
site, linked asset origin, or comma-separated HTTPS origins configured in
the API Worker's `SUBMISSION_ASSET_ORIGINS`; use base64 for other sources.
Authgear reviewers need a verified allowlisted email.

## Creator studio

Starter models, part editing and GLB export run entirely in the browser at
`/vibe` (`/create` is an alias). Approved Beta members can generate or edit a
model with Workers AI and submit the GLB to the catalog review queue. After
generation the studio renders front and three-quarter views into a single JPEG
and sends it with the scene spec to `POST /api/v1/vibe/critique`. Visual review
applies at most two rounds of geometric fixes; each round can be undone.
Generation and review share a 20 successful requests/hour member/IP limit.

## Architecture

| Component | Role |
| --- | --- |
| [Web Worker](web/worker.js) | Serves the catalog, [API docs](https://hk3d.johnny-co.tech/api-docs), and the `/vibe` creator studio. Forwards `/api`, `/api/*`, `/openapi.json`, `/mcp`, and `/media/*` through the `API` service binding. |
| [API Worker](api/worker.js) | Implements the REST API, Streamable HTTP MCP, and submission and moderation flows. |
| [D1 schema](api/schema.sql) and private R2 | The `DB` binding stores catalog records, submissions, and comments. The `BUCKET` binding stores model and preview files, served through the Worker. |
| Workers AI and Authgear | The `AI` binding supports natural-language search, creator generation, and submission classification. Authgear handles sign-in for account features. |

## Self-host on Cloudflare

1. Sign in with `npx wrangler login`. In [api/wrangler.jsonc](api/wrangler.jsonc) and [web/wrangler.jsonc](web/wrangler.jsonc), replace the account ID with yours and set `SITE_ORIGIN` to your web origin. In the web config, replace the production custom-domain route with your own (or remove the route to use `workers.dev`). If you rename the API Worker, update the web config's `API` service binding to match.
2. Create D1 and private R2 resources. Set `database_name` and `database_id` for the `DB` binding and `bucket_name` for the `BUCKET` binding in the API config to match the resources you create. Keep the API's `ai` binding for Workers AI features, or omit it if you do not want to use Workers AI.

   ```sh
   npx wrangler d1 create hk-3d-objects --config api/wrangler.jsonc --update-config=false
   npx wrangler r2 bucket create hk-3d-objects-assets --config api/wrangler.jsonc --update-config=false
   ```

3. Apply the schema before deploying. It is safe to reapply on existing
   databases and provisions the submission quota table and indexes without
   replacing existing quota history or catalog rows:

   ```sh
   npx wrangler d1 execute DB --remote --file api/schema.sql --config api/wrangler.jsonc
   ```

   For an existing database initialized before **Show code**, apply the [source-spec migration](api/add-source-spec.sql) once as well:

   ```sh
   npx wrangler d1 execute DB --remote --file api/add-source-spec.sql --config api/wrangler.jsonc
   ```

   Then deploy the API before the web Worker. For non-interactive deployment,
   supply `CLOUDFLARE_API_TOKEN` with D1 Write, Workers Scripts Write, and
   Workers Routes Write permissions for the target account/zone:

   ```sh
   npm ci --prefix web
   npx wrangler deploy --config api/wrangler.jsonc --keep-vars
   npx wrangler deploy --config web/wrangler.jsonc --keep-vars
   ```

4. For token-based administration, store `ADMIN_TOKEN` with `npx wrangler secret put ADMIN_TOKEN --config api/wrangler.jsonc`. To enable sign-in, configure `AUTHGEAR_ISSUER`, `AUTHGEAR_CLIENT_ID`, and comma-separated `ADMIN_EMAILS` on both Workers, and register your web origin plus `/admin` as an allowed redirect URL in Authgear. Public catalog reads do not require Authgear.

Welcome emails are optional: configure `AUTHGEAR_WEBHOOK_SECRET`, `WELCOME_FROM`, and either a Cloudflare email binding named `EMAIL` or a `RESEND_API_KEY` secret on the API Worker.

### Seed the catalog

After applying the remote schema, set `CLOUDFLARE_ACCOUNT_ID`, `HK3D_D1_DATABASE_ID`, and a D1 write-scoped `CLOUDFLARE_API_TOKEN` in your environment, then run:

```sh
node scripts/import-from-api.mjs
```

The [importer](scripts/import-from-api.mjs) copies public catalog metadata and comments, not model binaries or private account identifiers. The source wins on object-ID conflicts; use a database intended to track that catalog. Imported URLs still point to the source asset host. Keep `LINKED_ASSET_ORIGIN` set on both Workers if you want to support gated downloads from that host; remove it if you are not serving linked assets.

## Contributing

Report bugs or suggest improvements in [GitHub Issues](https://github.com/1155194577/hk-3d-objects/issues). For code changes, open a focused pull request and describe how you verified it. The end-to-end suite defaults to the live site; use `HK3D_BASE_URL` to point it at another deployment with a populated catalog.

```sh
npm ci --prefix web
node --test tests/submissions.test.mjs tests/seo.mjs
```

Run the live smoke suite separately:

```sh
node --test tests/e2e.mjs
```

Provide `HK3D_PLAYWRIGHT_MODULE` (an installed Playwright module entry point) and optionally `HK3D_CHROME` (a Chrome binary) to run browser checks. Set `HK3D_ADMIN_TOKEN` only against a deployment where temporary test fixtures are allowed, and `HK3D_LINKED_OBJECT_ID` to an imported GLB's ID to also check its viewer and download.

The creator browser test uses stubbed AI responses and uploads, so it does not
need an account and does not submit anything live. It writes desktop and mobile
screenshots under `artifacts/` (override with `HK3D_VIBE_SCREENSHOTS`). To also
exercise real Workers AI generation, visual review and GLB export, supply an
approved Authgear JWT as `HK3D_MEMBER_TOKEN`.

To contribute a model, use the [submission form](https://hk3d.johnny-co.tech/submit) and include the author, attribution, and license. Only submit work you have permission to share.

## License

The repository code is [MIT licensed](LICENSE). **Models are not covered by the code license.** Check each model's `licence` field and attribution before reuse, especially for commercial use. Some assets come from Hong Kong open data (including the Lands Department and CSDI) and require attribution; some depict third-party trademarks for identification only.
