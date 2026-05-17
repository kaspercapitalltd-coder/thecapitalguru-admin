import { RejectionPayload } from '../services/email.service';
import { config } from '../config';

export function generateRejectedEmail(payload: RejectionPayload): string {
  const price = payload.planPrice.toLocaleString('en-IN');
  return `
<!DOCTYPE html>
<html>
<body style="background-color: #0A0A0A; margin: 0; padding: 40px 0; font-family: 'Helvetica Neue', Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #111111; border-radius: 8px; overflow: hidden;">
    <!-- Red top band -->
    <tr><td style="height: 4px; background: #EF4444;"></td></tr>
    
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
              <div style="width: 40px; height: 40px; background-color: #EF4444; border-radius: 50%; color: #FFF; display: inline-block; line-height: 40px; font-size: 20px;">✕</div>
            </td>
          </tr>
          <tr><td align="center" style="padding-top: 20px;"><h1 style="color: #FFFFFF; font-size: 32px; font-weight: 800; margin: 0;">PAYMENT VERIFICATION <span style="color: #EF4444;">FAILED.</span></h1></td></tr>
        </table>

        <!-- REJECTION REASON BOX -->
        <table width="100%" cellpadding="20" style="margin-top: 40px; background-color: #1A0000; border-left: 4px solid #EF4444; border-top: 1px solid rgba(239,68,68,0.3); border-right: 1px solid rgba(239,68,68,0.3); border-bottom: 1px solid rgba(239,68,68,0.3); border-radius: 0 4px 4px 0;">
          <tr>
            <td>
              <div style="color: #EF4444; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; font-weight: bold;">REASON FOR REJECTION</div>
              <div style="color: #FFFFFF; font-size: 15px; line-height: 1.7;">
                ${payload.rejectionReason}
              </div>
            </td>
          </tr>
        </table>

        <!-- Order details -->
        <table width="100%" cellpadding="15" cellspacing="0" style="margin-top: 20px; background-color: #1A1A1A;">
          <tr>
            <td>
              <table width="100%" style="color: #FFFFFF; font-size: 14px;">
                <tr><td style="padding: 5px 0; color: #A0A0A0;">Plan:</td><td align="right">${payload.planName} (₹${price})</td></tr>
                <tr><td style="padding: 5px 0; color: #A0A0A0;">UTR:</td><td align="right" style="font-family: monospace;">${payload.utrNumber}</td></tr>
                <tr>
                  <td style="padding: 5px 0; color: #A0A0A0;">Status:</td>
                  <td align="right"><span style="background-color: #7F1D1D; color: #FCA5A5; padding: 4px 10px; border-radius: 12px; font-size: 11px; font-weight: bold; letter-spacing: 1px;">REJECTED</span></td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        <!-- Actions -->
        <table width="100%" style="margin-top: 30px; color: #A0A0A0; font-size: 14px; line-height: 1.6;">
          <tr><td style="color: #FFFFFF; font-weight: bold; margin-bottom: 15px;">WHAT YOU CAN DO:</td></tr>
          <tr><td style="padding: 5px 0;">1. Verify your UTR: ${payload.utrNumber} is correct</td></tr>
          <tr><td style="padding: 5px 0;">2. Ensure you paid exactly ₹${price} (no rounding)</td></tr>
          <tr><td style="padding: 5px 0;">3. If you believe this is an error, contact us with payment screenshot</td></tr>
          <tr><td style="padding: 5px 0;">4. <a href="${config.tcgSiteUrl}/checkout" style="color: #EF4444;">Resubmit your order</a> at our checkout page</td></tr>
        </table>

        <!-- Support -->
        <table width="100%" style="margin-top: 30px; text-align: center;">
          <tr>
            <td style="padding-top: 15px;">
              <a href="#" style="display:inline-block;background:#25D366;color:#FFF;padding:10px 20px;text-decoration:none;border-radius:4px;margin-right:10px;">WhatsApp Us</a>
              <a href="#" style="display:inline-block;background:#2AABEE;color:#FFF;padding:10px 20px;text-decoration:none;border-radius:4px;">Telegram Support</a>
            </td>
          </tr>
        </table>
        
        <!-- Re-apply CTA -->
        <table width="100%" style="margin-top: 30px; text-align: center;">
          <tr>
            <td>
              <a href="${config.tcgSiteUrl}/checkout" style="display:inline-block;color:#EF4444;font-weight:bold;text-decoration:none;">Place a new order →</a>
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
    <tr><td style="height: 4px; background: #EF4444;"></td></tr>
  </table>
</body>
</html>
`;
}
