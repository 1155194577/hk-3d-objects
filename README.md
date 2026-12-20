# Hong Kong 3D Objects

A public database of Hong Kong 3D assets — street props, cha chaan teng items,
transport, convenience-store goods and CUHK campus buildings — with a web
gallery, a REST API and an MCP server so AI clients can search, comment on and
upload assets for review.

- Live site: https://hk-3d-objects-web.taigu3103.workers.dev
- API docs: https://hk-3d-objects-web.taigu3103.workers.dev/api-docs
- OpenAPI: https://hk-3d-objects-api.taigu3103.workers.dev/openapi.json
- MCP endpoint: `POST https://hk-3d-objects-api.taigu3103.workers.dev/mcp`

## Layout

| Path | What |
| --- | --- |
| `web/worker.js` | Cloudflare Worker serving the gallery site (trilingual EN / 繁體 / 簡體, search, submit form, admin portal, terms/privacy). |
| `api/worker.js` | Cloudflare Worker API: objects, themes, natural-language search, submissions + review, comments, gated downloads, MCP tools. |
| `api/schema.sql` | D1 schema for objects and submissions (comments/welcome tables are created by the worker). |
| `mcp/` | Zero-dependency local stdio MCP server (Node ≥ 18) wrapping the public API. |

## API quick start

```bash
curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/objects?limit=5"
curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/search?q=茶餐廳飲嘢"
curl "https://hk-3d-objects-api.taigu3103.workers.dev/api/v1/objects/239/comments"
```

Reads need no key. Posting comments and downloading models need a logged-in
account (Authgear JWT as `Authorization: Bearer <token>`). Uploads go through
`POST /api/v1/submissions` and are published only after human review.
Each asset carries its own licence field — check it before commercial use.

## MCP

Remote (Streamable HTTP):

```bash
claude mcp add --transport http hk-3d-objects https://hk-3d-objects-api.taigu3103.workers.dev/mcp
```

Tools: `search_objects`, `natural_search`, `get_object`, `list_themes`,
`upload_submission`, `list_comments`, `add_comment`.
See `mcp/README.md` for the local stdio version.

## Deploying your own copy

Both workers run on Cloudflare Workers.

API worker bindings: D1 `DB`, R2 `BUCKET`, Workers AI `AI`.
Secrets/vars (set with `wrangler secret put`, never commit them):
`ADMIN_TOKEN`, `AUTHGEAR_ISSUER`, `AUTHGEAR_CLIENT_ID`, `ADMIN_EMAILS`,
optional `AUTHGEAR_WEBHOOK_SECRET`, `RESEND_API_KEY`, `WELCOME_FROM`.

Web worker binding: service binding `API` → the API worker.

## Licence

Code in this repository: MIT. 3D assets served by the live site keep their
per-asset licence (see each object's `licence` field); some are derived from
Hong Kong open data (Lands Department / CSDI, attribution required) and some
depict third-party trademarks for identification only.
