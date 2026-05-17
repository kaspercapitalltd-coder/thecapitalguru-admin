# TCG Agent Deployment Guide (Vercel)

### STEP 1 — CREATE A NEW TELEGRAM BOT FOR ADMIN:
- Open Telegram → @BotFather
- /newbot → Name: "TCG Admin Bot" → Username: "tcg_admin_orders_bot"
- Save the bot token → TELEGRAM_BOT_TOKEN

### STEP 2 — CREATE INTERNAL ADMIN CHANNEL:
- Create a new PRIVATE Telegram channel: "TCG Admin Orders"
- Add your new bot as admin with "Post Messages" + "Edit Messages" permissions
- Get channel ID: forward any channel message to @userinfobot → note the negative number
- TELEGRAM_ADMIN_CHANNEL_ID = that number (e.g., -1001234567890)

### STEP 3 — SETUP RESEND:
- Create account at resend.com (no credit card)
- Add and verify domain: thecapitalguru.net
- Create API key → RESEND_API_KEY
- Free tier: 3,000 emails/month, 100/day — perfect for this volume

### STEP 4 — SETUP SUPABASE:
- Create an account at supabase.com
- Create a new project.
- Find your `Project URL` inside Project Settings -> API. This is `SUPABASE_URL`.
- Find your `service_role` secret inside Project Settings -> API. This is `SUPABASE_SERVICE_ROLE_KEY`.

### STEP 5 — DEPLOY TO VERCEL:
Since Vercel is a serverless environment, this bot uses Webhooks (not polling) to listen to Telegram updates.
- Create an account at vercel.com
- Create a new project → Import from your GitHub repo.
- Ensure the Framework Preset is set to **Angular**.
- Add **ALL** environment variables in the Vercel dashboard:
  - `TELEGRAM_BOT_TOKEN`
  - `TELEGRAM_ADMIN_CHANNEL_ID`
  - `TELEGRAM_WEBHOOK_SECRET` (generate a random string)
  - `GEMINI_API_KEY` (Get from Google AI Studio)
  - `RESEND_API_KEY`
  - `FROM_EMAIL` (e.g., noreply@thecapitalguru.net)
  - `FROM_NAME` (e.g., The Capital Guru)
  - `SUPABASE_URL`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `SUPPORT_WHATSAPP`
  - `SUPPORT_TELEGRAM`
  - `SUPPORT_EMAIL`
  - `TCG_SITE_URL`
- Deploy the project.
- After deploying, note your Vercel domain (e.g., `https://your-project.vercel.app`).
- Go back to your environment variables on Vercel and add:
  - `WEBHOOK_DOMAIN` = `https://your-project.vercel.app` (without a trailing slash)
- Redeploy your project so the new environment variable is applied.

### STEP 6 — SET WEBHOOK:
- To tell Telegram where to send updates, you need to set the webhook.
- You can do this by running the script locally:
  \`WEBHOOK_DOMAIN=https://your-project.vercel.app TELEGRAM_BOT_TOKEN=your_token TELEGRAM_WEBHOOK_SECRET=your_secret npx tsx src/set-webhook.ts\`
- Verify webhook: \`https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/getWebhookInfo\` and see if the URL is set.

### STEP 7 — TEST THE FULL FLOW:
- Post a sample receipt message in your admin channel
- Bot should reply with parsed details + 3 buttons
- Tap VERIFIED → check welcome email arrives → send t.me/+ link → check access email
- Tap PENDING on another test → check pending email
- Tap REJECTED → type reason → check rejection email

### STEP 8 — CONNECT TO EXISTING TCG SITE:
The TCG site's Telegram bot sends receipts to the public channel.
This admin bot sends to the private admin channel.
Both bots can be triggered from the same order submission.
