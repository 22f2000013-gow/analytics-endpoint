export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-API-Key");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const apiKey = req.headers["x-api-key"];
  if (!apiKey || apiKey !== "ak_fasf0glqd8k8ykobkxgp6lr3") {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { events } = req.body;
  if (!events || !Array.isArray(events)) {
    return res.status(400).json({ error: "Invalid request body" });
  }

  const total_events = events.length;
  const unique_users = new Set(events.map(e => e.user)).size;
  const revenue = events.filter(e => e.amount > 0).reduce((sum, e) => sum + e.amount, 0);

  const userTotals = {};
  for (const e of events) {
    if (e.amount > 0) userTotals[e.user] = (userTotals[e.user] || 0) + e.amount;
  }
  const top_user = Object.entries(userTotals).sort((a, b) => b[1] - a[1])[0][0];

  return res.status(200).json({
    email: "22f2000013@ds.study.iitm.ac.in",
    total_events,
    unique_users,
    revenue,
    top_user,
  });
}