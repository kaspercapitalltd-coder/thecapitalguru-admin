import { Telegraf, Markup } from 'telegraf';
import { config } from '../config';
import { isReceiptText } from '../utils/validate';
import { formatReceiptSummary } from '../utils/format';
import { parserService } from '../services/parser.service';
import { stateManager } from '../state/conversation.state';
import crypto from 'crypto';

export function setupMessageHandler(bot: Telegraf): void {
  bot.on('message', async (ctx, next) => {
    // Only process text messages in the configured admin channel
    const chatId = ctx.chat.id.toString();
    const msg = ctx.message as unknown as { reply_to_message?: unknown, text?: string, message_id: number };
    if (chatId !== config.telegramAdminChannelId && !msg?.reply_to_message) {
      if (msg && 'reply_to_message' in msg) {
          // let reply handler deal with it
          return next();
      }
      return next();
    }
    
    // Ignore if it's a reply (handled by reply.handler.ts)
    if (msg && 'reply_to_message' in msg && msg.reply_to_message) {
      return next();
    }

    const text = msg && 'text' in msg ? msg.text : null;
    if (!text) return next();

    // Quick check: does this look like an order receipt?
    if (!isReceiptText(text)) return next();

    // React to the original message with 👀 emoji to show we're processing
    await ctx.react('👀').catch(() => undefined);

    // Parse with Gemini
    const parsed = await parserService.parse(text);
    
    if (!parsed) {
      await ctx.reply(
        '⚠️ <b>Could not parse this receipt.</b>\nCheck format and try again.',
        {
          parse_mode: 'HTML',
          reply_parameters: { message_id: msg.message_id }
        }
      );
      return next();
    }

    const summaryText = formatReceiptSummary(parsed);

    const keyboard = Markup.inlineKeyboard([
      [
        Markup.button.callback('✅ VERIFIED', `verify:${msg.message_id}`),
        Markup.button.callback('⏳ PENDING', `pending:${msg.message_id}`),
        Markup.button.callback('❌ REJECTED', `reject:${msg.message_id}`)
      ]
    ]);

    const botReply = await ctx.reply(summaryText, {
      parse_mode: 'HTML',
      reply_parameters: { message_id: msg.message_id },
      ...keyboard
    });

    // Remove the 👀 react, add 👍 react
    await ctx.react('👍').catch(() => undefined);

    // Store conversation state
    const stateKey = stateManager.makeKey(ctx.chat.id, msg.message_id);
    stateManager.set(stateKey, {
      orderId: crypto.randomUUID(),
      parsedOrder: parsed,
      step: 'awaiting_action',
      adminMessageId: msg.message_id,
      botReplyMessageId: botReply.message_id,
      channelId: ctx.chat.id,
      createdAt: Date.now()
    });

    return next();
  });
}
