import { GoogleGenAI, Type } from '@google/genai';
import { config } from '../config';
import { ParsedOrder } from '../models/order.model';

const ai = config.geminiApiKey ? new GoogleGenAI({
  apiKey: config.geminiApiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
}) : null;

export class ParserService {
  async parse(receiptText: string): Promise<ParsedOrder | null> {
    if (!ai) return this.fallbackParse(receiptText);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Parse this order receipt and return JSON:\n\n${receiptText}`,
        config: {
          systemInstruction: "You are an order receipt parser for The Capital Guru, an Indian stock market F&O signals platform. Extract order details from Telegram bot receipts and return ONLY valid JSON with no other text. Always return all fields. If a field is not found, use empty string. Mobile numbers should include country code prefix (e.g., +919106713107). Telegram IDs should include @ prefix. Plan price should be a number (integer), remove ₹ and commas. agreedTerms and agreedSebi should be boolean: true if 'Yes' is present, false otherwise.",
          temperature: 0,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              planName: { type: Type.STRING },
              planPrice: { type: Type.NUMBER },
              fullName: { type: Type.STRING },
              email: { type: Type.STRING },
              mobile: { type: Type.STRING },
              telegramId: { type: Type.STRING },
              utrNumber: { type: Type.STRING },
              timestamp: { type: Type.STRING },
              agreedTerms: { type: Type.BOOLEAN },
              agreedSebi: { type: Type.BOOLEAN }
            },
            required: ["planName", "planPrice", "fullName", "email", "mobile", "telegramId", "utrNumber", "timestamp", "agreedTerms", "agreedSebi"]
          }
        }
      });

      const text = response.text;
      if (!text) {
          throw new Error('Empty response');
      }
      
      const jsonStr = text.trim();
      const parsed = JSON.parse(jsonStr);

      if (!parsed.email || !parsed.fullName || !parsed.utrNumber) {
        throw new Error('Missing required fields');
      }

      parsed.rawText = receiptText;
      return parsed as ParsedOrder;

    } catch (error) {
      console.error('Gemini API Error:', error);
      return this.fallbackParse(receiptText);
    }
  }

  private fallbackParse(receiptText: string): ParsedOrder | null {
    try {
      const extract = (regex: RegExp) => {
        const match = receiptText.match(regex);
        return match ? match[1].trim() : '';
      };

      const planPriceMatch = receiptText.match(/₹([\d,]+)/);
      const planPrice = planPriceMatch ? parseInt(planPriceMatch[1].replace(/,/g, ''), 10) : 0;

      const parsed: ParsedOrder = {
        planName: extract(/Plan:\s*(.*)/i),
        planPrice,
        fullName: extract(/Name:\s*(.*)/i),
        email: extract(/Email:\s*(.*)/i),
        mobile: extract(/Mobile:\s*(.*)/i),
        telegramId: extract(/Telegram:\s*(.*)/i),
        utrNumber: extract(/UTR Number:\s*(.*)/i),
        timestamp: extract(/Time:\s*(.*)/i),
        agreedTerms: /T&C Agreed:\s*Yes/i.test(receiptText),
        agreedSebi: /SEBI Agreed:\s*Yes/i.test(receiptText),
        rawText: receiptText
      };

      if (!parsed.email || !parsed.fullName || !parsed.utrNumber) {
        return null; // Both failed
      }
      return parsed;
    } catch {
      return null;
    }
  }

  async suggestRejectionReasons(order: ParsedOrder): Promise<string[]> {
    if (!ai) return ['Invalid UTR', 'Amount mismatch', 'Duplicate UTR', 'Payment pending'];
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Given this order (UTR: ${order.utrNumber}, Amount: ₹${order.planPrice}, Plan: ${order.planName}), suggest 5 professional rejection reasons a trading signal platform admin might use. Return an array of 5 strings only.`,
        config: {
            temperature: 0.7,
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING
                }
            }
        }
      });

      const text = response.text;
      if (!text) {
          throw new Error('Empty response');
      }

      const jsonStr = text.trim();
      return JSON.parse(jsonStr) as string[];
    } catch (e) {
      console.error(e);
      return ['Invalid UTR', 'Amount mismatch', 'Duplicate UTR', 'Payment pending'];
    }
  }
}

export const parserService = new ParserService();
