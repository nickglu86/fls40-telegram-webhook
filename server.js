require('dotenv').config();
const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const bodyParser = require('body-parser');

// Get token from environment variables
const TOKEN = process.env.BOT_TOKEN;

if (!TOKEN) {
  console.error('BOT_TOKEN environment variable is required');
  process.exit(1);
}

const bot = new TelegramBot(TOKEN);

const app = express();
app.use(bodyParser.json());

app.post(`/bot${TOKEN}`, (req, res) => {
  console.log('Webhook POST received:', req.body);
  bot.processUpdate(req.body);
  res.sendStatus(200);
});

bot.on('message', (msg) => {
  console.log('Message received:', msg);
  if (msg.web_app_data) {
    const data = JSON.parse(msg.web_app_data.data);
    const text = `🏋️ Training: ${data.type}\nDuration: ${data.length} min\nEffort: ${data.effort}`;
    bot.sendMessage(msg.chat.id, text);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
