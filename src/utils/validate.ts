export function isTelegramInviteLink(url: string): boolean {
  if (!url) return false;
  return (url.startsWith('https://t.me/+') || url.startsWith('https://t.me/joinchat/')) && url.length >= 20;
}

export function isReceiptText(text: string): boolean {
  if (!text) return false;
  const markers = ["NEW ORDER", "UTR Number", "Plan:", "Email:", "Mobile:", "Telegram:"];
  return markers.every(marker => text.includes(marker));
}

export function isValidUTR(utr: string): boolean {
  if (!utr) return false;
  const alphanumeric = /^[a-zA-Z0-9]+$/;
  return alphanumeric.test(utr) && utr.length >= 10 && utr.length <= 22;
}
