import { PendingPayload } from '../services/email.service';

export function generatePendingEmail(payload: PendingPayload): string {
  return `
<!DOCTYPE html>
<html>
<body style="background-color: #0A0A0A; margin: 0; padding: 40px 0; font-family: 'Helvetica Neue', Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #111111; border-radius: 8px; overflow: hidden;">
    <!-- Amber top band -->
    <tr><td style="height: 4px; background: #F59E0B;"></td></tr>
    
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
              <div style="width: 40px; height: 40px; background-color: #F59E0B; border-radius: 50%; color: #000; display: inline-block; line-height: 40px; font-size: 20px;">⏳</div>
            </td>
          </tr>
          <tr><td align="center" style="padding-top: 20px;"><h1 style="color: #FFFFFF; font-size: 32px; font-weight: 800; margin: 0;">PAYMENT RECEIVED. <span style="color: #F59E0B;">VERIFYING NOW.</span></h1></td></tr>
          <tr><td align="center" style="padding-top: 10px;"><p style="color: #A0A0A0; font-size: 16px; margin: 0;">We've got your order, ${payload.name}. Our team is verifying your UTR payment.</p></td></tr>
        </table>

        <!-- Order details -->
        <table width="100%" cellpadding="15" cellspacing="0" style="margin-top: 40px; background-color: #1A1A1A; border-left: 4px solid #F59E0B;">
          <tr>
            <td>
              <table width="100%" style="color: #FFFFFF; font-size: 14px;">
                <tr><td style="padding: 5px 0; color: #A0A0A0;">Plan:</td><td align="right">${payload.planName}</td></tr>
                <tr><td style="padding: 5px 0; color: #A0A0A0;">UTR:</td><td align="right" style="font-family: monospace; color: #F59E0B; background-color: #2D1A00; padding: 2px 6px;">${payload.utrNumber}</td></tr>
                <tr>
                  <td style="padding: 5px 0; color: #A0A0A0;">Status:</td>
                  <td align="right"><span style="background-color: #78350F; color: #FCD34D; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: bold; letter-spacing: 1px;">⏳ PENDING VERIFICATION</span></td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- Timeline -->
        <table width="100%" style="margin-top: 40px; color: #A0A0A0; font-size: 14px; line-height: 1.6;">
          <tr>
            <td style="padding-bottom: 20px;">
              <span style="color: #F59E0B; font-size: 24px; font-weight: 800; margin-right: 15px; vertical-align: middle;">01</span>
              <span style="vertical-align: middle;">Team cross-checks UTR ${payload.utrNumber} against UPI records</span>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom: 20px;">
              <span style="color: #F59E0B; font-size: 24px; font-weight: 800; margin-right: 15px; vertical-align: middle;">02</span>
              <span style="vertical-align: middle;">If verified: you receive a Welcome email with Telegram invite link</span>
            </td>
          </tr>
          <tr>
            <td>
              <span style="color: #F59E0B; font-size: 24px; font-weight: 800; margin-right: 15px; vertical-align: middle;">03</span>
              <span style="vertical-align: middle;">Verification: Mon–Fri, 9AM–6PM IST. Usually 2–4 hours.</span>
            </td>
          </tr>
        </table>

        <!-- Support -->
        <table width="100%" style="margin-top: 40px; text-align: center;">
          <tr><td style="color: #FFFFFF; margin-bottom: 15px;">Got proof? Contact us:</td></tr>
          <tr>
            <td style="padding-top: 15px;">
              <a href="#" style="display:inline-block;background:#25D366;color:#FFF;padding:10px 20px;text-decoration:none;border-radius:4px;margin-right:10px;">WhatsApp Us</a>
              <a href="#" style="display:inline-block;background:#2AABEE;color:#FFF;padding:10px 20px;text-decoration:none;border-radius:4px;">Telegram Support</a>
            </td>
          </tr>
        </table>

      </td>
    </tr>
    
    <!-- Footer -->
    <tr>
      <td style="background-color: #0A0A0A; padding: 20px; text-align: center;">
        <p style="color: #606060; font-size: 12px; margin: 0;">© 2026 The Capital Guru</p>
      </td>
    </tr>
    <tr><td style="height: 4px; background: #F59E0B;"></td></tr>
  </table>
</body>
</html>
`;
}
