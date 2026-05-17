import { Telegraf } from 'telegraf';
import { config } from '../src/config';
import { setupMessageHandler } from '../src/handlers/message.handler';
import { setupCallbackHandler } from '../src/handlers/callback.handler';
import { setupReplyHandler } from '../src/handlers/reply.handler';

let bot: Telegraf | null = null;
if (config.telegramBotToken) {
  bot = new Telegraf(config.telegramBotToken);

  bot.catch((err, ctx) => {
    console.error(`Bot error for ${ctx.updateType}:`, err);
    ctx.reply('⚠️ An error occurred. Please try again.').catch(() => undefined);
  });

  setupReplyHandler(bot);
  setupMessageHandler(bot);
  setupCallbackHandler(bot);
}

// Vercel Serverless Function signature
export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  if (bot) {
    // Telegraf's handleUpdate takes the request body and processes it
    await bot.handleUpdate(req.body, res);
    if (!res.headersSent) {
        res.status(200).send('OK');
    }
  } else {
    res.status(500).send('Bot not configured');
  }
}
