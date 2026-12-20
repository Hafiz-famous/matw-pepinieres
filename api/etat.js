import { redis, guard } from "./_lib.js";

/* Starting point: the census from the visit of 16/12/2026, written once. */
const RECENSEMENT = [["Papayer", 350], ["Citronnier", 288], ["Oranger", 288], ["Avocatier", 186], ["Corossolier", 122]];

async function seed() {
  if (!(await redis.set("seeded", "1", { nx: true }))) return;
  const rows = RECENSEMENT.map(([espece, vivants], i) => ({
    id: "recensement-" + espece.toLowerCase(), date: "2026-12-16", espece, vivants, morts: 0, nouveaux: 0, hauteur: null,
    etat: "bon", problemes: [], travaux: [], photos: [], agent: "Visite MATW",
    note: "Recensement de la visite / Census from the visit", ts: 1797422400000 + i,
  }));
  await redis.rpush("suivis", ...rows);
  await redis.incr("v");
}

export default async function handler(req, res) {
  if (!guard(req, res, "GET")) return;
  const v = String((await redis.get("v")) ?? 0);
  if (req.query.v && req.query.v === v) return res.json({ v, same: true });
  await seed();
  const [v2, suivis, messages, photos] = await Promise.all([
    redis.get("v"), redis.lrange("suivis", 0, 999), redis.lrange("messages", 0, 199), redis.lrange("photos", 0, 59),
  ]);
  res.json({ v: String(v2 ?? 0), suivis, messages, photos });
}
