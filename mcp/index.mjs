#!/usr/bin/env node
// Hong Kong 3D Objects — MCP server (stdio, no dependencies, Node >= 18)
// Tools proxy to the public REST API; uploads enter the human-review queue.
import { readFile } from "node:fs/promises";
import { createInterface } from "node:readline";

const API = (process.env.HK3D_API_BASE || "https://hk-3d-objects-api.taigu3103.workers.dev").replace(/\/$/, "");
const CATEGORIES = ["transport","food","street","culture","buildings","convenience"];
const LICENCES = ["CC0","CC BY 4.0","CC BY-SA 4.0","CC BY-NC 4.0",
  "own scan, check before commercial use","other, check before commercial use"];

const TOOLS = [
  { name: "search_objects",
    description: "Keyword search / list Hong Kong 3D assets (q, category, theme filters).",
    inputSchema: { type: "object", properties: {
      q: { type: "string" }, category: { type: "string" }, theme: { type: "string" },
      limit: { type: "integer", minimum: 1, maximum: 50, default: 20 },
      offset: { type: "integer", minimum: 0, default: 0 } } } },
  { name: "natural_search",
    description: "Natural-language search in Cantonese/Chinese/English, e.g. 茶餐廳飲嘢.",
    inputSchema: { type: "object", required: ["q"], properties: {
      q: { type: "string" }, limit: { type: "integer", minimum: 1, maximum: 50, default: 20 } } } },
  { name: "get_object",
    description: "Get one 3D asset by numeric id.",
    inputSchema: { type: "object", required: ["id"], properties: { id: { type: "integer", minimum: 1 } } } },
  { name: "list_themes",
    description: "List theme slugs with object counts.",
    inputSchema: { type: "object", properties: {} } },
  { name: "list_comments",
    description: "List visible comments on a 3D asset by object id.",
    inputSchema: { type: "object", required: ["object_id"], properties: {
      object_id: { type: "integer", minimum: 1 },
      limit: { type: "integer", minimum: 1, maximum: 50, default: 20 },
      offset: { type: "integer", minimum: 0, default: 0 } } } },
  { name: "add_comment",
    description: "Post a comment on a 3D asset. Login required: auth_token = Authgear JWT, or set HK3D_AUTH_TOKEN env.",
    inputSchema: { type: "object", required: ["object_id","body"], properties: {
      object_id: { type: "integer", minimum: 1 }, body: { type: "string", maxLength: 1000 },
      auth_token: { type: "string" } } } },
  { name: "upload_submission",
    description: "Upload a GLB for human review (max 20MB, 5/hour/IP; not published until an admin approves). Provide exactly one of glb_path (local file), glb_base64, or glb_url (https). Optional preview_path / preview_base64.",
    inputSchema: { type: "object", required: ["name","title_zh","author","category","licence"], properties: {
      name: { type: "string" }, title_zh: { type: "string" }, author: { type: "string" },
      category: { type: "string", enum: CATEGORIES },
      licence: { type: "string", enum: LICENCES },
      themes: { type: "string" }, description: { type: "string" }, tags: { type: "string" },
      glb_path: { type: "string", description: "Local path to a .glb file" },
      glb_base64: { type: "string" }, glb_url: { type: "string" },
      preview_path: { type: "string" }, preview_base64: { type: "string" } } } },
];

const text = (d) => ({ content: [{ type: "text", text: JSON.stringify(d, null, 2) }] });
const err = (m) => ({ content: [{ type: "text", text: String(m) }], isError: true });
async function apiGet(path) {
  const r = await fetch(API + path);
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("API " + r.status + ": " + JSON.stringify(body));
  return body;
}
async function callTool(name, a = {}) {
  if (name === "search_objects") {
    const p = new URLSearchParams({ limit: String(Math.min(50, a.limit || 20)), offset: String(a.offset || 0) });
    for (const k of ["q","category","theme"]) if (a[k]) p.set(k, a[k]);
    return text(await apiGet("/api/v1/objects?" + p));
  }
  if (name === "natural_search") {
    if (!a.q) return err("q required");
    const p = new URLSearchParams({ q: a.q, limit: String(Math.min(50, a.limit || 20)) });
    return text(await apiGet("/api/v1/search?" + p));
  }
  if (name === "get_object") return text(await apiGet("/api/v1/objects/" + Number(a.id)));
  if (name === "list_themes") return text(await apiGet("/api/v1/themes?limit=200"));
  if (name === "list_comments") {
    const p = new URLSearchParams({ limit: String(Math.min(50, a.limit || 20)), offset: String(a.offset || 0) });
    return text(await apiGet("/api/v1/objects/" + Number(a.object_id) + "/comments?" + p));
  }
  if (name === "add_comment") {
    const tok = a.auth_token || process.env.HK3D_AUTH_TOKEN || "";
    if (!tok) return err("login_required: pass auth_token (Authgear JWT) or set HK3D_AUTH_TOKEN");
    const r = await fetch(API + "/api/v1/objects/" + Number(a.object_id) + "/comments", {
      method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + tok },
      body: JSON.stringify({ body: String(a.body || "") }) });
    const body = await r.json().catch(() => ({}));
    return r.ok ? text(body) : err("API " + r.status + ": " + JSON.stringify(body));
  }
  if (name === "upload_submission") {
    const sources = ["glb_path","glb_base64","glb_url"].filter((k) => a[k]);
    if (sources.length !== 1) return err("provide exactly one of glb_path, glb_base64, glb_url");
    let buf;
    if (a.glb_path) buf = await readFile(a.glb_path);
    else if (a.glb_base64) buf = Buffer.from(String(a.glb_base64).replace(/^data:[^,]*,/, ""), "base64");
    else {
      const r = await fetch(a.glb_url);
      if (!r.ok) return err("fetching glb_url failed: HTTP " + r.status);
      buf = Buffer.from(await r.arrayBuffer());
    }
    if (buf.length > 20 * 1024 * 1024) return err("GLB too large (max 20MB)");
    if (buf.subarray(0, 4).toString() !== "glTF") return err("model must be a binary GLB file");
    const form = new FormData();
    for (const k of ["name","title_zh","author","category","licence","themes","description","tags"])
      if (a[k]) form.set(k, String(a[k]));
    form.set("model", new Blob([buf], { type: "model/gltf-binary" }), "model.glb");
    let preview = null;
    if (a.preview_path) preview = await readFile(a.preview_path);
    else if (a.preview_base64) preview = Buffer.from(String(a.preview_base64).replace(/^data:[^,]*,/, ""), "base64");
    if (preview) form.set("preview", new Blob([preview]), "preview.jpg");
    const r = await fetch(API + "/api/v1/submissions", { method: "POST", body: form });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) return err("upload failed HTTP " + r.status + ": " + JSON.stringify(body));
    return text({ ...body, message: "Uploaded for human review; published after admin approval." });
  }
  return err("unknown tool: " + name);
}

const send = (o) => process.stdout.write(JSON.stringify(o) + "\n");
const rl = createInterface({ input: process.stdin });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let m; try { m = JSON.parse(line); } catch { return; }
  const id = m.id !== undefined ? m.id : null;
  if (!m.method || m.method.startsWith("notifications/")) return;
  try {
    if (m.method === "initialize") send({ jsonrpc: "2.0", id, result: {
      protocolVersion: ["2025-03-26","2024-11-05"].includes(m.params?.protocolVersion)
        ? m.params.protocolVersion : "2025-03-26",
      capabilities: { tools: {} },
      serverInfo: { name: "hk-3d-objects", version: "1.0.0" } } });
    else if (m.method === "ping") send({ jsonrpc: "2.0", id, result: {} });
    else if (m.method === "tools/list") send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    else if (m.method === "tools/call") {
      let result;
      try { result = await callTool(m.params?.name, m.params?.arguments); }
      catch (e) { result = err("tool failed: " + (e.message || e)); }
      send({ jsonrpc: "2.0", id, result });
    }
    else send({ jsonrpc: "2.0", id, error: { code: -32601, message: "method not found: " + m.method } });
  } catch (e) {
    send({ jsonrpc: "2.0", id, error: { code: -32603, message: String(e.message || e) } });
  }
});
