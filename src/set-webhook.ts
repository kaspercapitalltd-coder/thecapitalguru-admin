import * as dotenv from 'dotenv';
dotenv.config();

async function run() {
  const token = process.env['TELEGRAM_BOT_TOKEN'];
  const domain = process.env['WEBHOOK_DOMAIN'] || process.env['APP_URL'];
  const secret = process.env['TELEGRAM_WEBHOOK_SECRET'];

  if (!token || !domain) {
    console.error('Missing TELEGRAM_BOT_TOKEN or WEBHOOK_DOMAIN in env variables.');
    process.exit(1);
  }

  const url = `https://api.telegram.org/bot${token}/setWebhook`;
  console.log(`Setting webhook to: ${domain}/api/webhook`);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: `${domain}/api/webhook`,
        secret_token: secret,
        allowed_updates: ['message', 'callback_query'],
        drop_pending_updates: true
      })
    });
    
    const data = await response.json();
    console.log('Webhook check response:', data);
  } catch (error) {
    console.error('Error setting webhook:', error);
  }
}

run();
