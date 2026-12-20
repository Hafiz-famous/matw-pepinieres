import { redis, guard, bump, str, newId, ESPECES, ETATS } from "./_lib.js";

export const config = { api: { bodyParser: { sizeLimit: "2mb" } } };

/* A photo arrives already reduced by the phone (JPEG, about 150 KB).
   With Vercel Blob connected it is stored there; otherwise in Redis. */
export default async function handler(req, res) {
  if (!guard(req, res, "POST")) return;
  const b = req.body || {};
  const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(typeof b.img === "string" ? b.img : "");
  if (!m || m[1].length > 1_200_000) return res.status(400).json({ error: "invalid" });
  const id = newId();
  let url;
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`photos/${id}.jpg`, Buffer.from(m[1], "base64"), { access: "public", contentType: "image/jpeg", addRandomSuffix: true });
    url = blob.url;
  } else {
    await redis.set("img:" + id, m[1]);
    url = "/api/img?id=" + id;
  }
  const p = {
    id, url, espece: ESPECES.includes(b.espece) ? b.espece : "", etat: ETATS.includes(b.etat) ? b.etat : "",
    date: str(b.date, 10), agent: str(b.agent, 60), note: str(b.note, 300), ts: Date.now(),
  };
  await redis.lpush("photos", p);
  await redis.ltrim("photos", 0, 1999);
  await bump();
  res.json({ id, url });
}
