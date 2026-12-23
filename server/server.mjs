/* Тексер: сервер-мысал / пример сервера. Тәуелділіксіз / без зависимостей, Node 20+.
   Іске қосу / запуск:  ANTHROPIC_API_KEY=... node server/server.mjs
   Автор: Уатбаев Максат (@MAKSIMTUBE) */
import http from "node:http";
import { readFile } from "node:fs/promises";
import "../cards.js";

const T = globalThis.TEKSER, E = process.env;
const PORT = +(E.PORT || 8080), KEY = E.ANTHROPIC_API_KEY || "", MODEL = E.MODEL || "claude-sonnet-5-6";
const API = E.ANTHROPIC_URL || "https://api.anthropic.com/v1/messages", DAILY = +(E.DAILY_LIMIT || 10);
const ROOT = new URL("../", import.meta.url);
const FILES = { "/": ["index.html", "text/html"], "/index.html": ["index.html", "text/html"], "/cards.js": ["cards.js", "text/javascript"], "/app.js": ["app.js", "text/javascript"] };
const TYPES = ["image/jpeg", "image/png", "image/webp"];

/* Күндік лимит / дневной лимит по IP. За прокси замените на id водителя из своего приложения. */
let day = "", hits = new Map();
function allowed(ip) {
  const d = new Date().toISOString().slice(0, 10); if (d !== day) { day = d; hits = new Map(); }
  const n = (hits.get(ip) || 0) + 1; hits.set(ip, n); return n <= DAILY;
}
async function body(req, max = 6e6) {
  const a = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > max) throw Object.assign(new Error("too large"), { code: 413 }); a.push(c); }
  try { return JSON.parse(Buffer.concat(a)); } catch { throw Object.assign(new Error("bad json"), { code: 400 }); }
}
async function diagnose(q) {
  const strs = a => Array.isArray(a) ? a.filter(x => typeof x === "string").slice(0, 30) : [];
  if (!T.CARS.some(c => c.id === q?.car)) throw Object.assign(new Error("unknown car"), { code: 400 });
  const images = (Array.isArray(q.images) ? q.images : []).slice(0, 4).filter(i => TYPES.includes(i?.type) && typeof i.data === "string");
  const picked = strs(q.picked), flags = strs(q.flags).filter(f => Object.hasOwn(T.FLAGS, f));
  const text = T.buildPrompt({ car: q.car, picked, flags, note: q.note, lang: q.lang === "ru" ? "ru" : "kk", photos: images.length });
  const r = await fetch(API, {
    method: "POST", signal: AbortSignal.timeout(60000),
    headers: { "content-type": "application/json", "x-api-key": KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODEL, max_tokens: 3000, messages: [{ role: "user", content: [...images.map(i => ({ type: "image", source: { type: "base64", media_type: i.type, data: i.data } })), { type: "text", text }] }] })
  });
  if (!r.ok) throw Object.assign(new Error("ai " + r.status), { code: 502 });
  const out = ((await r.json()).content || []).filter(c => c.type === "text").map(c => c.text).join("");
  let raw; try { raw = JSON.parse(out.slice(out.indexOf("{"), out.lastIndexOf("}") + 1)); } catch { throw Object.assign(new Error("ai format"), { code: 502 }); }
  const ok = T.cleanAI(raw, T.match(q.car, picked, flags).light);
  if (!ok) throw Object.assign(new Error("ai empty"), { code: 502 });
  return ok;
}
http.createServer(async (req, res) => {
  const send = (c, d, t = "application/json") => res.writeHead(c, { "content-type": t + "; charset=utf-8", "x-content-type-options": "nosniff" }).end(d);
  try {
    const path = req.url.split("?")[0];
    if (req.method === "POST" && path === "/api/diagnose") {
      if (!KEY) return send(503, '{"error":"no key"}');
      if (!allowed(req.socket.remoteAddress)) return send(429, '{"error":"daily limit"}');
      return send(200, JSON.stringify(await diagnose(await body(req))));
    }
    if (path === "/config.js") return send(200, `globalThis.TEKSER_CONFIG={api:${KEY ? '"/api/diagnose"' : '""'}};`, "text/javascript");
    const f = FILES[path]; if (!f) return send(404, '{"error":"not found"}');
    send(200, await readFile(new URL(f[0], ROOT)), f[1]);
  } catch (e) { if (!e.code) console.error(e.message); send(Number.isInteger(e.code) ? e.code : 500, JSON.stringify({ error: Number.isInteger(e.code) ? e.message : "server" })); }
}).listen(PORT, () => console.log(`Тексер: http://localhost:${PORT}  ЖИ/ИИ: ${KEY ? MODEL : "off"}`));
