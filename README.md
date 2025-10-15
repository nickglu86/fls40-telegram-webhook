# FLS40 Telegram Webhook Bot

A Telegram bot that receives fitness training data via webhook and processes web app data from Telegram.

## Features

- Receives webhook updates from Telegram
- Processes fitness training data from Telegram web apps
- Displays formatted training information (type, duration, effort)

## Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd fls40-telegram-webhook
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Telegram bot token:
   ```
   BOT_TOKEN=your_bot_token_here
   PORT=3000
   ```

4. **Get a Telegram Bot Token**
   - Message [@BotFather](https://t.me/BotFather) on Telegram
   - Create a new bot with `/newbot`
   - Copy the token and add it to your `.env` file

5. **Set up Webhook**
   - Deploy your server to a public URL (e.g., Heroku, Railway, etc.)
   - Set the webhook URL with your bot token:
   ```bash
   curl -X POST "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook" \
        -H "Content-Type: application/json" \
        -d '{"url": "https://your-domain.com/bot<YOUR_BOT_TOKEN>"}'
   ```

6. **Run the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## Usage

The bot listens for messages containing web app data. When it receives training data in the format:
```json
{
  "type": "Cardio",
  "length": 30,
  "effort": "High"
}
```

It will respond with a formatted message showing the training details.

## API Endpoints

- `POST /bot<TOKEN>` - Webhook endpoint for Telegram updates

## Development

The project uses:
- **Express.js** - Web framework
- **node-telegram-bot-api** - Telegram Bot API wrapper
- **dotenv** - Environment variable management

## License

MIT
