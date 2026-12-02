const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
const webAppUrl = process.env.PUBLIC_APP_URL || "http://localhost:5173";

if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not set");

const api = `https://api.telegram.org/bot${token}`;
let offset = 0;

async function send(method, body) {
  const response = await fetch(`${api}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`${method}: ${response.status} ${await response.text()}`);
  }
  return response.json();
}

async function handle(update) {
  const message = update.message;
  if (!message?.text) return;

  if (message.text === "/start" || message.text === "/menu") {
    await send("sendMessage", {
      chat_id: message.chat.id,
      text: "Darxan Burger menyusi",
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "Menyuni ochish",
              web_app: { url: webAppUrl },
            },
          ],
        ],
      },
    });
  }

  if (message.text === "/chatid") {
    await send("sendMessage", {
      chat_id: message.chat.id,
      text: `Chat ID: ${message.chat.id}`,
    });
  }
}

console.log(`Darxan bot lokal ishlamoqda: ${webAppUrl}`);
if (chatId) console.log(`Admin chat: ${chatId}`);

while (true) {
  try {
    const response = await fetch(
      `${api}/getUpdates?timeout=30&offset=${offset}`,
    );
    if (!response.ok) throw new Error(`getUpdates: ${response.status}`);
    const data = await response.json();

    for (const update of data.result || []) {
      offset = update.update_id + 1;
      await handle(update);
    }
  } catch (error) {
    console.error(error.message);
    await new Promise((resolve) => setTimeout(resolve, 3000));
  }
}
