export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const token = process.env.MP_ACCESS_TOKEN;
    if (!token) return res.status(400).json({ error: "MP_ACCESS_TOKEN nao configurado na Vercel" });

    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const valor = Math.max(1, Number(body.valor || body.amount || 5));
    const mpUrl = "https://" + ["api", "mercadopago", "com"].join(".") + "/checkout/preferences";
    const siteUrl = "https://" + ["toryx-ia", "vercel", "app"].join(".");

    const r = await fetch(mpUrl, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items: [{
          title: "Apoio ao Criador - Toryx Labs",
          quantity: 1,
          currency_id: "BRL",
          unit_price: valor
        }],
        back_urls: { success: siteUrl, failure: siteUrl, pending: siteUrl },
        auto_return: "approved"
      })
    });

    const data = await r.json();
    return res.status(200).json({ init_point: data.init_point || "" });
  } catch (e) {
    return res.status(500).json({ error: "Falha ao criar checkout" });
  }
}
