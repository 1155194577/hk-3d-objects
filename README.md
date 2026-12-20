# Hong Kong 3D Objects

A public database of Hong Kong 3D assets — street props, cha chaan teng items,
transport, convenience-store goods and CUHK campus buildings — with a web
gallery, a REST API and an MCP server so AI clients can search, comment on and
upload assets for review.

- Live site: https://hk3d.johnny-co.tech
- API docs: https://hk3d.johnny-co.tech/api-docs
- OpenAPI: https://hk3d.johnny-co.tech/openapi.json
- MCP endpoint: `POST https://hk3d.johnny-co.tech/mcp`

## Layout

| Path | What |
| --- | --- |
| `web/worker.js` | Cloudflare Worker serving the gallery site (trilingual EN / 繁體 / 簡體, search, submit form, admin portal, terms/privacy). |
| `api/worker.js` | Cloudflare Worker API: objects, themes, natural-language search, submissions + review, comments, gated downloads, MCP tools. |
| `api/schema.sql` | D1 schema for objects and submissions (comments/welcome tables are created by the worker). |
| `mcp/` | Zero-dependency local stdio MCP server (Node ≥ 18) wrapping the public API. |

## API quick start

```bash
curl "https://hk3d.johnny-co.tech/api/v1/objects?limit=5"
curl "https://hk3d.johnny-co.tech/api/v1/search?q=茶餐廳飲嘢"
curl "https://hk3d.johnny-co.tech/api/v1/objects/<id>/comments"
```

Reads need no key. Posting comments and downloading models need a logged-in
account (Authgear JWT as `Authorization: Bearer <token>`). Uploads go through
`POST /api/v1/submissions` and are published only after human review.
Each asset carries its own licence field — check it before commercial use.
In the gallery, **Show code** copies an embed snippet or the public preview GLB
URL. It also offers the parametric JSON when the model has source data.
Submissions can include an optional `source_spec` JSON object as a multipart
text field, which becomes public when approved. The `/create` editor includes
it automatically.

## MCP

Remote (Streamable HTTP):

```bash
claude mcp add --transport http hk-3d-objects https://hk3d.johnny-co.tech/mcp
```

Tools: `search_objects`, `natural_search`, `get_object`, `list_themes`,
`upload_submission`, `list_comments`, `add_comment`.
See `mcp/README.md` for the local stdio version.

## Deploying your own copy

Both workers run on Cloudflare Workers. The web worker owns the custom domain
and forwards `/api/*`, `/openapi.json`, `/mcp`, and `/media/*` to the API
through the `API` service binding. The API uses D1, private R2 and Workers AI.

With an authenticated Wrangler CLI, apply the D1 schema **before** deploying
the API, then deploy the web Worker. The schema is safe to reapply on an
existing database: it creates the submission quota table and both quota
indexes if missing, without replacing an existing `vibe_generations` table
or changing catalog rows. For non-interactive deployment, provide
`CLOUDFLARE_API_TOKEN` in the environment with D1 Write, Workers Scripts
Write, and Workers Routes Write permissions for the target account/zone.

```sh
npm ci --prefix web
wrangler d1 execute hk-3d-objects --remote --file api/schema.sql --config api/wrangler.jsonc
wrangler deploy --config api/wrangler.jsonc --keep-vars
wrangler deploy --config web/wrangler.jsonc --keep-vars
```

On an existing database initialized before the **Show code** feature, run
`wrangler d1 execute hk-3d-objects --remote --file api/add-source-spec.sql --config api/wrangler.jsonc`
once before deploying the API worker. Fresh databases already have these
columns from `api/schema.sql`.

Set `ADMIN_TOKEN` as a Wrangler secret on the API worker for token-based
administration. To enable account features, configure `AUTHGEAR_ISSUER`,
`AUTHGEAR_CLIENT_ID`, and `ADMIN_EMAILS` on **both** workers and register
`https://hk3d.johnny-co.tech/admin` as an allowed redirect URI in Authgear.
Without those settings, public reads and submissions work but sign-in is
disabled. Set `AUTHGEAR_WEBHOOK_SECRET` and email credentials separately if
welcome emails are needed.

### Import the public catalog

After applying `api/schema.sql`, run `node scripts/import-from-api.mjs`
with `CLOUDFLARE_ACCOUNT_ID`, `HK3D_D1_DATABASE_ID`, and
`CLOUDFLARE_API_TOKEN` in the environment. The script reads the original
public API at fewer than 60 requests per minute, upserts catalog rows with
their original IDs, and inserts public comments without private account
identifiers. Themes are derived from the imported object records. The
source wins on object-ID conflicts, so only run the importer on a database
intended to track that catalog.

Imported model and thumbnail URLs stay on the source asset host and retain
their attribution and licence metadata. Set `LINKED_ASSET_ORIGIN` on both
workers for gated downloads from that host.

Submissions accept self-contained GLB v2 models (20 MiB) and optional
JPG/PNG/WebP previews (5 MiB). Public uploads remain enabled and share a
five-attempt rolling hourly IP quota across REST and remote MCP; signed-in
creator uploads are additionally limited by account. Remote MCP accepts
GLB URLs only from the site, linked asset origin, or comma-separated HTTPS
origins configured in the API Worker's `SUBMISSION_ASSET_ORIGINS`; use base64
for other sources. Authgear-based reviewers need a verified allowlisted email.

## End-to-end tests

Run the offline submission and review suite with Node.js 24:

```sh
node --test tests/submissions.test.mjs
```

The gallery exposes permanent URLs at `/objects/<id>` and `/category/<category>`.
Append `?lang=zh-Hant` or `?lang=zh-Hans` to switch from English. Existing
`/?object=<id>` links still work and advertise the new canonical URL.
The sitemap at `/sitemap.xml` is generated from the live catalog.

```sh
node --test tests/seo.mjs tests/e2e.mjs
```

The suite defaults to the deployed custom domain (`HK3D_BASE_URL` overrides
it). Set `HK3D_ADMIN_TOKEN` in the environment to run write checks against a
deployment where temporary fixtures are allowed; the suite cleans up the
records it creates. Set `HK3D_PLAYWRIGHT_MODULE` to the installed Playwright
module entry point and, optionally, `HK3D_CHROME` to a system Chrome executable
to exercise the gallery and save screenshots under `artifacts/`. Set
`HK3D_LINKED_OBJECT_ID` to an imported GLB's ID to also verify its viewer and
download.

## Licence

Code in this repository: MIT. 3D assets served by the live site keep their
per-asset licence (see each object's `licence` field); some are derived from
Hong Kong open data (Lands Department / CSDI, attribution required) and some
depict third-party trademarks for identification only.
