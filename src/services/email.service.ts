import { Resend } from 'resend';
import { config } from '../config';
import { generateWelcomeEmail } from '../templates/welcome.email';
import { generateAccessEmail } from '../templates/access.email';
import { generatePendingEmail } from '../templates/pending.email';
import { generateRejectedEmail } from '../templates/rejected.email';

const resend = config.resendApiKey ? new Resend(config.resendApiKey) : null;

export interface EmailResult {
  success: boolean;
  emailId?: string;
  error?: string;
}

export interface WelcomePayload { to: string; name: string; planName: string; planPrice: number; utrNumber: string; }
export interface AccessPayload { to: string; name: string; telegramId: string; telegramLink: string; planName: string; planPrice: number; }
export interface PendingPayload { to: string; name: string; planName: string; planPrice: number; utrNumber: string; }
export interface RejectionPayload { to: string; name: string; planName: string; planPrice: number; utrNumber: string; rejectionReason: string; }

export class EmailService {
  async sendWelcome(payload: WelcomePayload): Promise<EmailResult> {
    if (!resend) return { success: true, emailId: 'mock-id' };
    try {
      const { data, error } = await resend.emails.send({
        from: `${config.fromName} <${config.fromEmail}>`,
        to: payload.to,
        subject: "🎉 Welcome to The Capital Guru — You're In!",
        html: generateWelcomeEmail(payload)
      });
      if (error) return { success: false, error: error.message };
      console.log(`✅ Welcome email sent to ${payload.to}`);
      return { success: true, emailId: data?.id };
    } catch (e: unknown) {
      return { success: false, error: (e as Error).message };
    }
  }

  async sendAccess(payload: AccessPayload): Promise<EmailResult> {
    if (!resend) return { success: true, emailId: 'mock-id' };
    try {
      const { data, error } = await resend.emails.send({
        from: `${config.fromName} <${config.fromEmail}>`,
        to: payload.to,
        subject: "🔗 Your Telegram Channel Access Link — The Capital Guru",
        html: generateAccessEmail(payload)
      });
      if (error) return { success: false, error: error.message };
      console.log(`✅ Access email sent to ${payload.to}`);
      return { success: true, emailId: data?.id };
    } catch (e: unknown) {
      return { success: false, error: (e as Error).message };
    }
  }

  async sendPending(payload: PendingPayload): Promise<EmailResult> {
    if (!resend) return { success: true, emailId: 'mock-id' };
    try {
      const { data, error } = await resend.emails.send({
        from: `${config.fromName} <${config.fromEmail}>`,
        to: payload.to,
        subject: "⏳ Your Order is Being Verified — The Capital Guru",
        html: generatePendingEmail(payload)
      });
      if (error) return { success: false, error: error.message };
      console.log(`✅ Pending email sent to ${payload.to}`);
      return { success: true, emailId: data?.id };
    } catch (e: unknown) {
      return { success: false, error: (e as Error).message };
    }
  }

  async sendRejection(payload: RejectionPayload): Promise<EmailResult> {
    if (!resend) return { success: true, emailId: 'mock-id' };
    try {
      const { data, error } = await resend.emails.send({
        from: `${config.fromName} <${config.fromEmail}>`,
        to: payload.to,
        subject: "❌ Order Update Required — The Capital Guru",
        html: generateRejectedEmail(payload)
      });
      if (error) return { success: false, error: error.message };
      console.log(`✅ Rejection email sent to ${payload.to}`);
      return { success: true, emailId: data?.id };
    } catch (e: unknown) {
      return { success: false, error: (e as Error).message };
    }
  }
}

export const emailService = new EmailService();
