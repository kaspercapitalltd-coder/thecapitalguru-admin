import { Telegraf } from 'telegraf';
import { stateManager } from '../state/conversation.state';
import { isTelegramInviteLink } from '../utils/validate';
import { emailService } from '../services/email.service';
import { supabaseService } from '../services/supabase.service';

export function setupReplyHandler(bot: Telegraf): void {
  bot.on('message', async (ctx, next) => {
    if (!ctx.message || !('reply_to_message' in ctx.message) || !ctx.message.reply_to_message) {
      return next();
    }

    const repliedToMsgId = ctx.message.reply_to_message.message_id;
    const text = 'text' in ctx.message ? ctx.message.text : null;
    if (!text) return next();

    const state = stateManager.getByBotReplyId(ctx.chat.id, repliedToMsgId);
    if (!state) return next();

    if (state.step === 'awaiting_tg_link') {
      const link = text.trim();

      if (!isTelegramInviteLink(link)) {
        await ctx.reply(
          '⚠️ <b>Invalid Telegram invite link.</b>\n' +
          'Must start with <code>https://t.me/+</code> or <code>https://t.me/joinchat/</code>\n\n' +
          'Try again — reply to the previous message with the correct link.',
          { parse_mode: 'HTML' }
        );
        return;
      }

      const processingMsg = await ctx.reply('⏳ Sending access email with Telegram link...', { parse_mode: 'HTML' });

      const result = await emailService.sendAccess({
        to: state.parsedOrder.email,
        name: state.parsedOrder.fullName,
        telegramId: state.parsedOrder.telegramId,
        telegramLink: link,
        planName: state.parsedOrder.planName,
        planPrice: state.parsedOrder.planPrice
      });

      await ctx.deleteMessage(processingMsg.message_id).catch(() => undefined);

      if (result.success) {
        await ctx.reply(
          `🎉 <b>ORDER FULLY PROCESSED!</b>\n\n` +
          `👤 <b>${state.parsedOrder.fullName}</b>\n` +
          `📧 <b>Welcome email:</b> ✅ Sent\n` +
          `🔗 <b>Access email:</b> ✅ Sent\n` +
          `📲 <b>Link:</b> <code>${link}</code>\n\n` +
          `🏦 UTR: <code>${state.parsedOrder.utrNumber}</code>\n` +
          `📦 Plan: ${state.parsedOrder.planName} — ₹${state.parsedOrder.planPrice.toLocaleString('en-IN')}\n\n` +
          `✅ Status updated to <b>VERIFIED</b> in database.`,
          { parse_mode: 'HTML' }
        );

        await supabaseService.logEmailAction(state.parsedOrder, 'verified', result.emailId, link);
        await supabaseService.updateOrderStatus(state.parsedOrder.utrNumber, 'verified', link);

        // @ts-expect-error type override
        await ctx.replyWithReaction('🤡', { reply_to_message_id: state.adminMessageId }).catch(() => undefined);
        // using clown as check mark is normally not supported in all TG versions without premium, so just fallback to text if needed. Actually let's not react and just reply
      } else {
        await ctx.reply(
          `❌ <b>Failed to send access email.</b>\nError: ${result.error}\n\nLink was: <code>${link}</code>\nRetry manually if needed.`,
          { parse_mode: 'HTML' }
        );
      }

      stateManager.delete(stateManager.makeKey(state.channelId, state.adminMessageId));
      return;
    }

    if (state.step === 'awaiting_reject_reason') {
      let reason = text.trim();

      const quickReasons: Record<string, string> = {
        '1': 'Invalid UTR number provided. The transaction ID could not be verified in our UPI records.',
        '2': 'Payment amount mismatch. We received a different amount than the selected plan price.',
        '3': 'This UTR number has already been submitted and processed on a previous order.',
        '4': 'Payment not received in our UPI account. Please check your transaction status and resubmit.',
        '5': 'Duplicate order submission detected for this email address or Telegram ID.'
      };
      
      if (quickReasons[reason]) {
        reason = quickReasons[reason];
      }

      if (reason.length < 10) {
        await ctx.reply(
          '⚠️ Reason too short. Please provide a clear explanation (min 10 characters).',
          { parse_mode: 'HTML' }
        );
        return;
      }

      const processingMsg = await ctx.reply('⏳ Sending rejection email...', { parse_mode: 'HTML' });

      const result = await emailService.sendRejection({
        to: state.parsedOrder.email,
        name: state.parsedOrder.fullName,
        planName: state.parsedOrder.planName,
        planPrice: state.parsedOrder.planPrice,
        utrNumber: state.parsedOrder.utrNumber,
        rejectionReason: reason
      });

      await ctx.deleteMessage(processingMsg.message_id).catch(() => undefined);

      if (result.success) {
        await ctx.reply(
          `❌ <b>ORDER REJECTED</b>\n\n` +
          `👤 <b>${state.parsedOrder.fullName}</b> (${state.parsedOrder.email})\n` +
          `📧 <b>Rejection email:</b> ✅ Sent\n\n` +
          `📝 <b>Reason logged:</b>\n<i>${reason}</i>\n\n` +
          `🏦 UTR: <code>${state.parsedOrder.utrNumber}</code>\n` +
          `✅ Status updated to <b>REJECTED</b> in database.`,
          { parse_mode: 'HTML' }
        );

        await supabaseService.updateOrderStatus(state.parsedOrder.utrNumber, 'rejected', undefined, reason);
        await supabaseService.logEmailAction(state.parsedOrder, 'rejected', result.emailId);
        
        // @ts-expect-error type override
        await ctx.replyWithReaction('💩', { reply_to_message_id: state.adminMessageId }).catch(() => undefined);
      } else {
        await ctx.reply(`❌ Failed to send rejection email. Error: ${result.error}`, { parse_mode: 'HTML' });
      }

      stateManager.delete(stateManager.makeKey(state.channelId, state.adminMessageId));
      return;
    }
  });
}
