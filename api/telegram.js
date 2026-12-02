export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID;

  if (!token || !adminChatId) {
    return res.status(500).json({ error: "Telegram bot is not configured" });
  }

  const body = req.body || {};
  const lines = [
    "🛍 Yangi buyurtma",
    `👤 Mijoz: ${body.customerName || "Ko'rsatilmagan"}`,
    `📞 Telefon: ${body.phone || "Ko'rsatilmagan"}`,
    `📍 Manzil: ${body.address || "Ko'rsatilmagan"}`,
    `💳 To'lov: ${body.payment || "Ko'rsatilmagan"}`,
    `💵 Jami: ${Number(body.total || 0).toLocaleString("uz-UZ")} so'm`,
  ];

  if (Array.isArray(body.items) && body.items.length) {
    lines.push("\n🍔 Buyurtma:");
    body.items.forEach((item) => {
      lines.push(`• ${item.name} — ${item.quantity} × ${item.price}`);
    });
  }

  if (body.comment) lines.push(`\n📝 Izoh: ${body.comment}`);

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: adminChatId,
        text: lines.join("\n"),
      }),
    },
  );

  const data = await response.json();
  if (!response.ok) {
    return res
      .status(502)
      .json({ error: "Telegram message failed", details: data });
  }

  return res.status(200).json({ ok: true });
}
