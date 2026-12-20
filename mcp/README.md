# Hong Kong 3D Objects — MCP Server

俾 AI（Claude、Cursor 等）直接搜尋香港 3D 資產資料庫，同上載 GLB 模型入審核隊列。

- 網站：https://hk3d.johnny-co.tech
- API 文件：https://hk3d.johnny-co.tech/api-docs

## Tools

| Tool | 用途 |
|---|---|
| `search_objects` | 關鍵字搜尋（q / category / theme 篩選） |
| `natural_search` | 自然語言搜尋，例：「茶餐廳飲嘢」 |
| `get_object` | 用 id 攞一件資產 |
| `list_themes` | 列出主題同數量 |
| `list_comments` | 睇一件資產嘅留言 |
| `add_comment` | 留言（要登入，傳 `auth_token` Authgear JWT 或設 `HK3D_AUTH_TOKEN`） |
| `upload_submission` | 上載 GLB（審核後先發佈，唔會即時公開） |

上載限制：GLB 最大 20MB、每 IP 每小時最多 5 件；必須填 name、title_zh、author、category、licence。
category 只可揀：`transport`、`food`、`street`、`culture`、`buildings`、`convenience`。

## 方法一：遠端 MCP（唔使安裝）

Streamable HTTP endpoint：

```
https://hk3d.johnny-co.tech/mcp
```

Claude Code：

```bash
claude mcp add --transport http hk-3d-objects https://hk3d.johnny-co.tech/mcp
```

Cursor（`.cursor/mcp.json`）：

```json
{
  "mcpServers": {
    "hk-3d-objects": {
      "url": "https://hk3d.johnny-co.tech/mcp"
    }
  }
}
```

遠端版 `upload_submission` 接受 `glb_base64` 或 `glb_url`（只限已設定嘅 HTTPS 資產來源）。其他網址請先下載再用 base64 上載。

## 方法二：本地 stdio（Node ≥ 18，零依賴）

從 GitHub Packages 安裝：

```bash
npm install -g @1155194577/hk-3d-objects-mcp --registry=https://npm.pkg.github.com
hk-3d-objects-mcp
```

或直接喺 repo 執行：

```bash
node index.mjs
```

Claude Desktop（`claude_desktop_config.json`）：

```json
{
  "mcpServers": {
    "hk-3d-objects": {
      "command": "node",
      "args": ["/absolute/path/to/hk-3d-mcp-server/index.mjs"]
    }
  }
}
```

Cursor（`.cursor/mcp.json`）：

```json
{
  "mcpServers": {
    "hk-3d-objects": {
      "command": "node",
      "args": ["/absolute/path/to/hk-3d-mcp-server/index.mjs"]
    }
  }
}
```

本地版額外支援 `glb_path` / `preview_path`，直接讀本機檔案上載。

可選環境變數 `HK3D_API_BASE` 改 API 位址（預設正式站）。
如需由其他受信任 HTTPS 資產來源讀取 GLB，用 `HK3D_SUBMISSION_ASSET_ORIGINS` 設定逗號分隔嘅 origin；本地版唔跟隨網址重新導向。

## 試吓

```bash
curl -s https://hk3d.johnny-co.tech/mcp \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## 授權注意

每件資產有自己嘅 `licence` 欄位，商用前要跟返。上載者要確保自己有權分享該模型。
