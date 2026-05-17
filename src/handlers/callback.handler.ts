import { Telegraf } from 'telegraf';
import { stateManager } from '../state/conversation.state';
import { formatReceiptSummary, formatIST } from '../utils/format';
import { emailService } from '../services/email.service';
import { supabaseService } from '../services/supabase.service';

export function setupCallbackHandler(bot: Telegraf): void {
  bot.action(/^verify:(\d+)$/, async (ctx) => {
    await ctx.answerCbQuery('Processing...', { show_alert: false }).catch(() => undefined);

    const originalMsgId = parseInt(ctx.match[1]);
    const stateKey = stateManager.makeKey(ctx.chat?.id || '', originalMsgId);
    const state = stateManager.get(stateKey);

    if (!state) {
      await ctx.answerCbQuery('❌ Session expired. Please reprocess the receipt.', { show_alert: true }).catch(() => undefined);
      return;
    }

    const { parsedOrder } = state;

    await ctx.editMessageText(
      `${formatReceiptSummary(parsedOrder)}\n\n⏳ <b>Processing verification...</b>`,
      { parse_mode: 'HTML' }
    ).catch(() => undefined);

    const welcomeResult = await emailService.sendWelcome({
      to: parsedOrder.email,
      name: parsedOrder.fullName,
      planName: parsedOrder.planName,
      planPrice: parsedOrder.planPrice,
      utrNumber: parsedOrder.utrNumber
    });

    if (!welcomeResult.success) {
      await ctx.editMessageText(
        `${formatReceiptSummary(parsedOrder)}\n\n❌ <b>Failed to send welcome email.</b>\nError: ${welcomeResult.error}\n\nTap to retry:`,
        {
          parse_mode: 'HTML',
          reply_markup: { inline_keyboard: [[
            { text: '🔄 Retry Welcome Email', callback_data: `verify:${originalMsgId}` }
          ]]}
        }
      ).catch(() => undefined);
      return;
    }

    const promptMsg = await ctx.reply(
      `✅ <b>Welcome email sent!</b> to <code>${parsedOrder.email}</code>\n\n` +
      `📲 Now send the <b>Telegram invite link</b> for <b>${parsedOrder.fullName}</b> (${parsedOrder.telegramId})\n\n` +
      `<i>Reply to this message with the invite link:\nhttps://t.me/+xxxxxxxxxxxx</i>`,
      {
        parse_mode: 'HTML',
        reply_parameters: { message_id: state.adminMessageId }
      }
    );

    stateManager.updateStep(stateKey, 'awaiting_tg_link', promptMsg.message_id);
    if (ctx.from) state.adminUserId = ctx.from.id;

    await ctx.editMessageText(
      `${formatReceiptSummary(parsedOrder)}\n\n✅ <b>Welcome email sent.</b>\n⏳ <b>Awaiting Telegram invite link...</b>`,
      { parse_mode: 'HTML' }
    ).catch(() => undefined);
  });

  bot.action(/^pending:(\d+)$/, async (ctx) => {
    await ctx.answerCbQuery('Sending pending email...', { show_alert: false }).catch(() => undefined);

    const originalMsgId = parseInt(ctx.match[1]);
    const stateKey = stateManager.makeKey(ctx.chat?.id || '', originalMsgId);
    const state = stateManager.get(stateKey);

    if (!state) {
      await ctx.answerCbQuery('❌ Session expired. Please reprocess the receipt.', { show_alert: true }).catch(() => undefined);
      return;
    }

    const { parsedOrder } = state;

    await ctx.editMessageText(
      `${formatReceiptSummary(parsedOrder)}\n\n⏳ <b>Sending pending email...</b>`,
      { parse_mode: 'HTML' }
    ).catch(() => undefined);

    const result = await emailService.sendPending({
      to: parsedOrder.email,
      name: parsedOrder.fullName,
      planName: parsedOrder.planName,
      planPrice: parsedOrder.planPrice,
      utrNumber: parsedOrder.utrNumber
    });

    if (result.success) {
      await ctx.editMessageText(
        `${formatReceiptSummary(parsedOrder)}\n\n` +
        `⏳ <b>PENDING EMAIL SENT</b>\n` +
        `📧 Sent to: <code>${parsedOrder.email}</code>\n` +
        `🕐 ${formatIST(new Date())}`,
        { parse_mode: 'HTML' }
      ).catch(() => undefined);
      
      await supabaseService.logEmailAction(parsedOrder, 'pending', result.emailId);
      // @ts-expect-error type override
      await ctx.replyWithReaction('⏳', { reply_to_message_id: originalMsgId }).catch(() => undefined);
    } else {
      await ctx.editMessageText(
        `${formatReceiptSummary(parsedOrder)}\n\n❌ <b>Failed to send pending email.</b>\nError: ${result.error}\n\nTap to retry:`,
        {
          parse_mode: 'HTML',
          reply_markup: { inline_keyboard: [[
            { text: '🔄 Retry Pending Email', callback_data: `pending:${originalMsgId}` }
          ]]}
        }
      ).catch(() => undefined);
      return;
    }

    stateManager.delete(stateKey);
  });

  bot.action(/^reject:(\d+)$/, async (ctx) => {
    await ctx.answerCbQuery('', { show_alert: false }).catch(() => undefined);

    const originalMsgId = parseInt(ctx.match[1]);
    const stateKey = stateManager.makeKey(ctx.chat?.id || '', originalMsgId);
    const state = stateManager.get(stateKey);

    if (!state) {
      await ctx.answerCbQuery('❌ Session expired. Please reprocess the receipt.', { show_alert: true }).catch(() => undefined);
      return;
    }

    const { parsedOrder } = state;

    await ctx.editMessageText(
      `${formatReceiptSummary(parsedOrder)}\n\n❌ <b>REJECTION SELECTED</b>\n⏳ Awaiting reason...`,
      { parse_mode: 'HTML' }
    ).catch(() => undefined);

    const promptMsg = await ctx.reply(
      `❌ <b>Rejection reason for ${parsedOrder.fullName}?</b>\n\n` +
      `Reply to this message with the reason.\n\n` +
      `<b>Quick reasons (reply with number):</b>\n` +
      `1. Invalid UTR number\n` +
      `2. Amount mismatch\n` +
      `3. UTR already used\n` +
      `4. Payment not received\n` +
      `5. Duplicate submission\n\n` +
      `<i>Or type a custom reason.</i>`,
      {
        parse_mode: 'HTML',
        reply_parameters: { message_id: state.adminMessageId }
      }
    );

    stateManager.updateStep(stateKey, 'awaiting_reject_reason', promptMsg.message_id);
  });
}
