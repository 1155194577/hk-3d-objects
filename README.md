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

With an authenticated Wrangler CLI:

```sh
wrangler d1 execute hk-3d-objects --remote --file api/schema.sql --config api/wrangler.jsonc
wrangler deploy --config api/wrangler.jsonc
wrangler deploy --config web/wrangler.jsonc
```

Set `ADMIN_TOKEN` as a Wrangler secret on the API worker for token-based
administration. To enable account features, configure `AUTHGEAR_ISSUER`,
`AUTHGEAR_CLIENT_ID`, and `ADMIN_EMAILS` on **both** workers and register
`https://hk3d.johnny-co.tech/admin` as an allowed redirect URI in Authgear.
Without those settings, public reads and submissions work but sign-in is
disabled. Set `AUTHGEAR_WEBHOOK_SECRET` and email credentials separately if
welcome emails are needed. The archive includes no existing catalog or model
bucket export; a fresh database has no catalog entries.

## End-to-end tests

```sh
node --test tests/e2e.mjs
```

The suite defaults to the deployed custom domain (`HK3D_BASE_URL` overrides
it). Set `HK3D_ADMIN_TOKEN` in the environment to run write checks against a
deployment where temporary fixtures are allowed; the suite cleans up the
records it creates. Set `HK3D_PLAYWRIGHT_MODULE` to the installed Playwright
module entry point and, optionally, `HK3D_CHROME` to a system Chrome executable
to exercise the gallery and save screenshots under `artifacts/`.

## Licence

Code in this repository: MIT. 3D assets served by the live site keep their
per-asset licence (see each object's `licence` field); some are derived from
Hong Kong open data (Lands Department / CSDI, attribution required) and some
depict third-party trademarks for identification only.
