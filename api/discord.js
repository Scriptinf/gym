export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) return res.status(500).json({ error: "DISCORD_WEBHOOK_URL is not set" });
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const content = String(body.content || "").slice(0, 300);
  if (!content) return res.status(400).json({ error: "empty" });
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content, allowed_mentions: { parse: [] } }),
  });
  return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
