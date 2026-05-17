import * as dotenv from 'dotenv';
dotenv.config();

export interface Config {
  telegramBotToken: string;
  telegramAdminChannelId: string;
  telegramWebhookSecret: string;
  geminiApiKey: string;
  resendApiKey: string;
  fromEmail: string;
  fromName: string;
  supabaseUrl: string;
  supabaseServiceRoleKey: string;
  webhookDomain: string;
  tcgSiteUrl: string;
  supportWhatsapp: string;
  supportTelegram: string;
  supportEmail: string;
  port: string;
}

export const config: Config = {
  telegramBotToken: process.env['TELEGRAM_BOT_TOKEN'] || '',
  telegramAdminChannelId: process.env['TELEGRAM_ADMIN_CHANNEL_ID'] || '',
  telegramWebhookSecret: process.env['TELEGRAM_WEBHOOK_SECRET'] || '',
  geminiApiKey: process.env['GEMINI_API_KEY'] || '',
  resendApiKey: process.env['RESEND_API_KEY'] || '',
  fromEmail: process.env['FROM_EMAIL'] || '',
  fromName: process.env['FROM_NAME'] || '',
  supabaseUrl: process.env['SUPABASE_URL'] || '',
  supabaseServiceRoleKey: process.env['SUPABASE_SERVICE_ROLE_KEY'] || '',
  webhookDomain: process.env['WEBHOOK_DOMAIN'] || '',
  tcgSiteUrl: process.env['TCG_SITE_URL'] || '',
  supportWhatsapp: process.env['SUPPORT_WHATSAPP'] || '',
  supportTelegram: process.env['SUPPORT_TELEGRAM'] || '',
  supportEmail: process.env['SUPPORT_EMAIL'] || '',
  port: process.env['PORT'] || '3000'
};
