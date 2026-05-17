export interface ParsedOrder {
  planName: string;
  planPrice: number;
  fullName: string;
  email: string;
  mobile: string;
  telegramId: string;
  utrNumber: string;
  timestamp: string;
  agreedTerms: boolean;
  agreedSebi: boolean;
  rawText: string;
}

export type ConversationStep =
  | 'awaiting_action'
  | 'awaiting_tg_link'
  | 'awaiting_reject_reason';

export interface ConversationState {
  orderId: string;
  parsedOrder: ParsedOrder;
  step: ConversationStep;
  adminMessageId: number;
  botReplyMessageId: number;
  channelId: number | string;
  adminUserId?: number;
  createdAt: number;
}
