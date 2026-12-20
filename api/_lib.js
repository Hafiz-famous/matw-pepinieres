import { Redis } from "@upstash/redis";

/* Vercel names these variables after the store (with or without a prefix): find them whatever the prefix. */
const env = process.env;
const pick = (...ends) => { for (const e of ends) { const k = Object.keys(env).find((k) => k === e || k.endsWith("_" + e)); if (k && env[k]) return env[k]; } };
const url = pick("UPSTASH_REDIS_REST_URL", "KV_REST_API_URL");
const token = pick("UPSTASH_REDIS_REST_TOKEN", "KV_REST_API_TOKEN");
export const redis = url && token ? new Redis({ url, token }) : null;

export const ESPECES = ["Papayer", "Citronnier", "Oranger", "Avocatier", "Corossolier"];
export const ETATS = ["bon", "moyen", "mauvais"];

export const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
export const int = (v) => (Number.isFinite(+v) && +v >= 0 ? Math.round(+v) : 0);
export const list = (a, n) => (Array.isArray(a) ? a.filter((x) => typeof x === "string").slice(0, n).map((x) => x.slice(0, 60)) : []);
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/* Common checks: no cache, the database must be connected, right method. */
export function guard(req, res, method) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== method) { res.status(405).json({ error: "method" }); return false; }
  if (!redis) { res.status(503).json({ error: "no_db" }); return false; }
  return true;
}

/* Every write bumps this number so phones know there is something new. */
export const bump = () => redis.incr("v");
