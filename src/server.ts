import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import { Telegraf } from 'telegraf';
import { config } from './config';
import { setupMessageHandler } from './handlers/message.handler';
import { setupCallbackHandler } from './handlers/callback.handler';
import { setupReplyHandler } from './handlers/reply.handler';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

// Setup Telegram bot
let bot: Telegraf | null = null;
if (config.telegramBotToken) {
  bot = new Telegraf(config.telegramBotToken);

  // Error handler
  bot.catch((err, ctx) => {
    console.error(`Bot error for ${ctx.updateType}:`, err);
    ctx.reply('⚠️ An error occurred. Please try again.').catch(() => undefined);
  });

  // Register handlers (ORDER MATTERS)
  setupReplyHandler(bot);
  setupMessageHandler(bot);
  setupCallbackHandler(bot);

  // Automatically start webhook or polling depending on env
  if (config.webhookDomain) {
    bot.telegram.setWebhook(`${config.webhookDomain}/webhook`, {
      secret_token: config.telegramWebhookSecret
    }).then(() => {
      console.log(`Webhook set to ${config.webhookDomain}/webhook`);
    }).catch(console.error);
  } else {
    // In dev mode without webhook domain, use polling
    if (process.env['NODE_ENV'] !== 'production') {
      bot.launch().then(() => console.log('Bot started via polling')).catch(console.error);
    }
  }
}

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', agent: 'TCG Admin Bot', uptime: process.uptime() });
});

app.post('/api/webhook', (req, res) => {
  if (bot) {
    bot.handleUpdate(req.body, res);
  } else {
    res.sendStatus(400);
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error: unknown) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
  
  process.once('SIGINT', () => {
    if (bot) bot.stop('SIGINT');
  });
  process.once('SIGTERM', () => {
    if (bot) bot.stop('SIGTERM');
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
