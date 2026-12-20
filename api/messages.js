import { redis, guard, bump, str, newId } from "./_lib.js";

export default async function handler(req, res) {
  if (!guard(req, res, "POST")) return;
  const b = req.body || {};
  const texte = str(b.texte, 1000).trim();
  if (!texte) return res.status(400).json({ error: "invalid" });
  const m = { id: newId(), auteur: str(b.auteur, 60) || "?", texte, photo: str(b.photo, 40) || null, fiche: !!b.fiche, ts: Date.now() };
  await redis.lpush("messages", m);
  await redis.ltrim("messages", 0, 999);
  await bump();
  res.json({ id: m.id });
}
