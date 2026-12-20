import { Redis } from "@upstash/redis";

const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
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
