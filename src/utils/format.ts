import { ParsedOrder } from '../models/order.model';

export function formatIST(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(date) + ' IST';
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatReceiptSummary(order: ParsedOrder): string {
  return `📋 <b>ORDER PARSED SUCCESSFULLY</b>

📦 <b>Plan:</b> ${order.planName} — <b>${formatINR(order.planPrice)}</b>
👤 <b>Name:</b> ${order.fullName}
📧 <b>Email:</b> <code>${order.email}</code>
📱 <b>Mobile:</b> <code>${order.mobile}</code>
💬 <b>Telegram:</b> ${order.telegramId}
🏦 <b>UTR:</b> <code>${order.utrNumber}</code>
⏰ <b>Time:</b> ${order.timestamp}

✅ T&C: ${order.agreedTerms ? 'Agreed' : 'Pending'} | ✅ SEBI: ${order.agreedSebi ? 'Agreed' : 'Pending'}

<i>Select an action below:</i>`;
}
