import { ConversationState, ConversationStep } from '../models/order.model';

export class ConversationStateManager {
  private storage = new Map<string, ConversationState>();

  set(key: string, state: ConversationState): void {
    this.storage.set(key, state);
    // Minimal auto-cleanup (normally you'd use setInterval or similar,
    // but just checking expiration on get works, or setting a timeout)
    setTimeout(() => {
      this.delete(key);
    }, 24 * 60 * 60 * 1000); // 24 hours
  }

  get(key: string): ConversationState | undefined {
    return this.storage.get(key);
  }

  delete(key: string): void {
    this.storage.delete(key);
  }

  getByBotReplyId(channelId: string | number, botMessageId: number): ConversationState | undefined {
    for (const state of this.storage.values()) {
      if (
        state.channelId.toString() === channelId.toString() &&
        state.botReplyMessageId === botMessageId
      ) {
        return state;
      }
    }
    return undefined;
  }

  updateStep(key: string, step: ConversationStep, botReplyMessageId?: number): void {
    const state = this.storage.get(key);
    if (state) {
      state.step = step;
      if (botReplyMessageId !== undefined) {
        state.botReplyMessageId = botReplyMessageId;
      }
      this.storage.set(key, state);
    }
  }

  makeKey(channelId: string | number, messageId: number): string {
    return `${channelId}:${messageId}`;
  }

  cleanExpired(): void {
    const now = Date.now();
    for (const [key, state] of this.storage.entries()) {
      if (now - state.createdAt > 24 * 60 * 60 * 1000) {
        this.storage.delete(key);
      }
    }
  }
}

export const stateManager = new ConversationStateManager();
