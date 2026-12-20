import { redis } from "./_lib.js";

export default async function handler(req, res) {
  const id = String(req.query.id || "");
  if (!redis || !/^[a-z0-9]{6,20}$/.test(id)) return res.status(404).end();
  const b64 = await redis.get("img:" + id);
  if (!b64) return res.status(404).end();
  res.setHeader("Content-Type", "image/jpeg");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  res.send(Buffer.from(String(b64), "base64"));
}
