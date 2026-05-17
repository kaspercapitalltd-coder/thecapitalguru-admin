import { WelcomePayload } from '../services/email.service';

export function generateWelcomeEmail(payload: WelcomePayload): string {
  const price = payload.planPrice.toLocaleString('en-IN');
  return `
<!DOCTYPE html>
<html>
<body style="background-color: #0A0A0A; margin: 0; padding: 40px 0; font-family: 'Helvetica Neue', Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #111111; border-radius: 8px; overflow: hidden;">
    <!-- Gold top band -->
    <tr><td style="height: 4px; background: linear-gradient(135deg, #D4AF37, #F0C040, #B8960C);"></td></tr>
    
    <tr>
      <td style="padding: 40px;">
        <!-- Logo & Tagline -->
        <table width="100%">
          <tr><td align="center"><img src="https://i.ibb.co/B5D5jjQG/122151.png" width="160" alt="The Capital Guru"></td></tr>
          <tr><td align="center" style="font-size: 11px; color: #606060; text-transform: uppercase; letter-spacing: 1px; padding-top: 10px;">India's Premier F&O Signal Platform</td></tr>
        </table>

        <!-- Hero section -->
        <table width="100%" style="margin-top: 40px;">
          <tr>
            <td align="center">
              <div style="width: 40px; height: 40px; background-color: #D4AF37; border-radius: 50%; color: #000; display: inline-block; line-height: 40px; font-size: 20px;">✓</div>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-top: 20px;">
              <h1 style="color: #FFFFFF; font-size: 32px; font-weight: 800; margin: 0;">YOUR ACCESS IS <span style="color: #D4AF37;">CONFIRMED.</span></h1>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-top: 10px;">
              <p style="color: #A0A0A0; font-size: 16px; margin: 0;">Welcome aboard, ${payload.name}. Your subscription is now active.</p>
            </td>
          </tr>
        </table>

        <!-- Order details -->
        <table width="100%" cellpadding="15" cellspacing="0" style="margin-top: 40px; background-color: #1A1A1A; border-left: 4px solid #D4AF37;">
          <tr>
            <td>
              <div style="font-size: 11px; color: #D4AF37; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;">YOUR SUBSCRIPTION DETAILS</div>
              <table width="100%" style="color: #FFFFFF; font-size: 14px;">
                <tr><td style="padding: 5px 0; color: #A0A0A0;">Plan:</td><td align="right">${payload.planName}</td></tr>
                <tr><td style="padding: 5px 0; color: #A0A0A0;">Amount:</td><td align="right" style="color: #D4AF37;">₹${price}</td></tr>
                <tr><td style="padding: 5px 0; color: #A0A0A0;">UTR:</td><td align="right" style="font-family: monospace;">${payload.utrNumber}</td></tr>
                <tr>
                  <td style="padding: 5px 0; color: #A0A0A0;">Status:</td>
                  <td align="right"><span style="background-color: #064E3B; color: #34D399; padding: 2px 8px; border-radius: 10px; font-size: 12px;">ACTIVE</span></td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- Benefits -->
        <table width="100%" style="margin-top: 30px;">
          <tr><td style="font-size: 14px; color: #D4AF37; font-weight: bold; margin-bottom: 10px;">MEMBERSHIP INCLUDES:</td></tr>
          <tr><td style="color: #FFFFFF; padding: 5px 0;"><span style="color: #D4AF37;">✓</span> Daily F&O Signals</td></tr>
          <tr><td style="color: #FFFFFF; padding: 5px 0;"><span style="color: #D4AF37;">✓</span> Market Analysis & Pre-market views</td></tr>
          <tr><td style="color: #FFFFFF; padding: 5px 0;"><span style="color: #D4AF37;">✓</span> Exact Entry, Stop Loss & Targets</td></tr>
          <tr><td style="color: #FFFFFF; padding: 5px 0;"><span style="color: #D4AF37;">✓</span> Real-time Trade Management updates</td></tr>
          <tr><td style="color: #FFFFFF; padding: 5px 0;"><span style="color: #D4AF37;">✓</span> Priority Support access</td></tr>
        </table>

        <!-- Risk Disclaimer -->
        <table width="100%" cellpadding="15" style="margin-top: 30px; background-color: #120D00; border: 1px solid #2A1800; border-radius: 6px;">
          <tr>
            <td style="color: #A0A0A0; font-size: 12px; line-height: 1.5;">
              <span style="color: #D4AF37; font-weight: bold;">⚠️ RISK DISCLAIMER:</span> Trading in F&O involves substantial risk and is not suitable for everyone. Past performance is not indicative of future results. Please ensure you understand the risks before trading.
            </td>
          </tr>
        </table>

      </td>
    </tr>
    
    <!-- Footer -->
    <tr>
      <td style="background-color: #0A0A0A; padding: 30px; text-align: center;">
        <p style="color: #D4AF37; font-size: 14px; margin: 0;">Telegram | WhatsApp | thecapitalguru.net</p>
        <p style="color: #606060; font-size: 12px; margin-top: 10px;">© 2026 The Capital Guru. Made with ❤️ in India 🇮🇳</p>
      </td>
    </tr>
    <!-- Gold bottom band -->
    <tr><td style="height: 4px; background: linear-gradient(135deg, #D4AF37, #F0C040, #B8960C);"></td></tr>
  </table>
</body>
</html>
`;
}
