import { createClient } from '@supabase/supabase-js';
import { config } from '../config';
import { ParsedOrder } from '../models/order.model';

const supabase = config.supabaseUrl && config.supabaseServiceRoleKey
  ? createClient(config.supabaseUrl, config.supabaseServiceRoleKey)
  : null;

export class SupabaseService {
  async logEmailAction(
    order: ParsedOrder,
    action: 'welcome' | 'access' | 'pending' | 'rejected' | 'verified',
    emailId?: string,
    telegramLink?: string
  ): Promise<void> {
    if (!supabase) return;

    try {
      // Upsert order
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .upsert({
          utr_number: order.utrNumber,
          full_name: order.fullName,
          email: order.email,
          mobile: order.mobile,
          telegram_id: order.telegramId,
          plan_name: order.planName,
          plan_price: order.planPrice,
          agreed_terms: order.agreedTerms,
          agreed_sebi: order.agreedSebi,
          status: action === 'verified' || action === 'rejected' || action === 'pending' ? action : 'pending',
          telegram_invite_link: telegramLink,
          updated_at: new Date().toISOString()
        }, { onConflict: 'utr_number' })
        .select('id')
        .single();

      if (orderError) throw orderError;
      if (!orderData) return;

      // Log email
      if (emailId || action) {
        await supabase.from('email_logs').insert({
          order_id: orderData.id,
          email_type: action,
          recipient_email: order.email,
          status: emailId ? 'sent' : 'failed',
          resend_id: emailId
        });
      }
    } catch (e) {
      console.error('Supabase error:', e);
    }
  }

  async updateOrderStatus(
    utrNumber: string,
    status: 'verified' | 'rejected' | 'pending',
    telegramLink?: string,
    rejectionReason?: string
  ): Promise<void> {
    if (!supabase) return;
    try {
      const updateData: Record<string, unknown> = { status, updated_at: new Date().toISOString() };
      if (status === 'verified') updateData['verified_at'] = new Date().toISOString();
      if (telegramLink) updateData['telegram_invite_link'] = telegramLink;
      if (rejectionReason) updateData['rejection_reason'] = rejectionReason;

      await supabase
        .from('orders')
        .update(updateData)
        .eq('utr_number', utrNumber);
    } catch (e) {
      console.error('Supabase update order error:', e);
    }
  }

  async findOrderByUTR(utrNumber: string): Promise<Record<string, unknown> | null> {
    if (!supabase) return null;
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('utr_number', utrNumber)
        .single();
      if (error) return null;
      return data;
    } catch {
      return null;
    }
  }
}

export const supabaseService = new SupabaseService();
