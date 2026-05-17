import { AccessPayload } from '../services/email.service';

export function generateAccessEmail(payload: AccessPayload): string {
  const price = payload.planPrice.toLocaleString('en-IN');
  return `
<!DOCTYPE html>
<html>
<body style="background-color: #0A0A0A; margin: 0; padding: 40px 0; font-family: 'Helvetica Neue', Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #111111; border-radius: 8px; overflow: hidden;">
    <tr><td style="height: 4px; background: linear-gradient(135deg, #D4AF37, #F0C040, #B8960C);"></td></tr>
    
    <tr>
      <td style="padding: 40px;">
        <!-- Logo -->
        <table width="100%">
          <tr><td align="center"><img src="https://i.ibb.co/B5D5jjQG/122151.png" width="160" alt="The Capital Guru"></td></tr>
        </table>

        <!-- Hero section -->
        <table width="100%" style="margin-top: 40px;">
          <tr>
            <td align="center">
              <div style="width: 40px; height: 40px; border: 2px solid #D4AF37; border-radius: 50%; color: #D4AF37; display: inline-block; line-height: 40px; font-size: 20px;">🔗</div>
            </td>
          </tr>
          <tr><td align="center" style="padding-top: 20px;"><h1 style="color: #FFFFFF; font-size: 32px; font-weight: 800; margin: 0;">YOUR TELEGRAM LINK IS READY.</h1></td></tr>
          <tr><td align="center" style="padding-top: 10px;"><p style="color: #A0A0A0; font-size: 16px; margin: 0;">${payload.name}, one tap to join your signal channel.</p></td></tr>
        </table>

        <!-- BIG ACCESS BUTTON -->
        <table width="100%" style="margin-top: 40px;">
          <tr>
            <td align="center">
              <a href="${payload.telegramLink}" style="display:inline-block;background:linear-gradient(135deg,#D4AF37,#F0C040,#B8960C);color:#000;font-size:16px;font-weight:700;padding:20px 40px;border-radius:4px;text-decoration:none;letter-spacing:0.06em;font-family:Helvetica Neue,sans-serif;">
                JOIN THE CHANNEL NOW →
              </a>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-top: 20px;">
              <p style="color: #606060; font-size: 14px; margin: 0;">Or copy this link:</p>
              <div style="margin-top: 10px; background-color: #0A0A0A; border: 1px solid #D4AF37; padding: 10px; font-family: monospace; color: #D4AF37; max-width: 400px; word-break: break-all;">
                ${payload.telegramLink}
              </div>
            </td>
          </tr>
        </table>

        <!-- Warning box -->
        <table width="100%" cellpadding="15" style="margin-top: 40px; background-color: #1A1000; border: 1px solid #F59E0B; border-radius: 6px;">
          <tr>
            <td style="color: #D1D5DB; font-size: 14px; line-height: 1.6;">
              <div style="color: #F59E0B; font-weight: bold; margin-bottom: 10px;">IMPORTANT — Please read before joining:</div>
              • This is a ONE-TIME invite link — do not share with anyone<br>
              • Join using your registered Telegram: <b>${payload.telegramId}</b><br>
              • Sharing this link = immediate account suspension, no refund<br>
              • Contact support if you face any issues joining
            </td>
          </tr>
        </table>

        <!-- Plan Reminder -->
        <table width="100%" style="margin-top: 30px;">
          <tr>
            <td align="center" style="color: #A0A0A0; font-size: 12px;">
              ${payload.planName} | ₹${price} | Active
            </td>
          </tr>
        </table>

      </td>
    </tr>
    
    <!-- Footer -->
    <tr>
      <td style="background-color: #0A0A0A; padding: 30px; text-align: center;">
        <p style="color: #606060; font-size: 12px; margin: 0;">© 2026 The Capital Guru. Made with ❤️ in India 🇮🇳</p>
      </td>
    </tr>
    <tr><td style="height: 4px; background: linear-gradient(135deg, #D4AF37, #F0C040, #B8960C);"></td></tr>
  </table>
</body>
</html>
`;
}
