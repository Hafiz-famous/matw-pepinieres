import { redis, guard, bump, str, int, list, newId, ESPECES, ETATS } from "./_lib.js";

export default async function handler(req, res) {
  if (!guard(req, res, "POST")) return;
  const b = req.body || {};
  if (!ESPECES.includes(b.espece) || !ETATS.includes(b.etat) || !Number.isFinite(+b.vivants)) return res.status(400).json({ error: "invalid" });
  const r = {
    id: newId(), date: /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : new Date().toISOString().slice(0, 10),
    espece: b.espece, vivants: int(b.vivants), morts: int(b.morts), nouveaux: int(b.nouveaux),
    hauteur: b.hauteur == null || b.hauteur === "" ? null : int(b.hauteur), etat: b.etat,
    problemes: list(b.problemes, 12), travaux: list(b.travaux, 12), note: str(b.note, 1000), agent: str(b.agent, 60),
    photos: list(b.photos, 4), ts: Date.now(),
  };
  await redis.lpush("suivis", r);
  await redis.ltrim("suivis", 0, 4999);
  await bump();
  res.json({ id: r.id });
}
