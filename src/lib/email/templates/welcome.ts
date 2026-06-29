interface WelcomeEmailProps {
  name: string;
  email: string;
}

export function getWelcomeEmailHTML({ name, email }: WelcomeEmailProps): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://neosenth.com";
  const logoUrl = 'https://neosenth.com/neosenth-logo-200x200px.png';
  const unsubscribeUrl = `${siteUrl}/unsubscribe?email=${encodeURIComponent(email)}`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to ViHi</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #1f2937;
      background-color: #f9fafb;
    }
    .email-wrapper {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }
    .header {
      background: linear-gradient(135deg, #b8893b 0%, #8a5a1f 100%);
      padding: 48px 32px;
      text-align: center;
    }
    .logo-container {
      margin-bottom: 24px;
    }
    .logo {
      height: 56px;
      width: auto;
      filter: brightness(0) invert(1);
    }
    .header-title {
      color: #ffffff;
      font-size: 28px;
      font-weight: 700;
      margin: 0;
      letter-spacing: -0.5px;
    }
    .header-subtitle {
      color: rgba(255, 255, 255, 0.9);
      font-size: 16px;
      margin-top: 8px;
      font-weight: 400;
    }
    .content {
      padding: 48px 32px;
    }
    .greeting {
      font-size: 20px;
      color: #111827;
      margin-bottom: 24px;
      font-weight: 600;
    }
    .content-text {
      font-size: 16px;
      color: #4b5563;
      margin-bottom: 20px;
      line-height: 1.7;
    }
    .highlight-box {
      background: linear-gradient(135deg, #fdf8ef 0%, #f6ead2 100%);
      border-left: 4px solid #b8893b;
      padding: 24px;
      border-radius: 8px;
      margin: 32px 0;
    }
    .highlight-text {
      font-size: 15px;
      color: #374151;
      line-height: 1.7;
      margin: 0;
    }
    .signature {
      margin-top: 40px;
      padding-top: 24px;
      border-top: 1px solid #e5e7eb;
    }
    .signature-text {
      font-size: 15px;
      color: #111827;
      margin-bottom: 4px;
    }
    .signature-name {
      font-size: 15px;
      color: #b8893b;
      font-weight: 600;
    }
    .footer {
      background-color: #f9fafb;
      padding: 32px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
    }
    .footer-brand {
      font-size: 14px;
      color: #374151;
      font-weight: 600;
      margin-bottom: 20px;
    }
    .social-links {
      margin: 20px 0;
    }
    .social-links a {
      display: inline-block;
      margin: 0 12px;
      color: #6b7280;
      text-decoration: none;
      font-size: 14px;
      transition: color 0.2s;
    }
    .social-links a:hover {
      color: #b8893b;
    }
    .footer-meta {
      font-size: 12px;
      color: #9ca3af;
      margin-top: 24px;
      line-height: 1.6;
    }
    .footer-link {
      color: #b8893b;
      text-decoration: none;
    }
    .footer-link:hover {
      text-decoration: underline;
    }
    @media only screen and (max-width: 600px) {
      .content { padding: 32px 24px; }
      .header { padding: 32px 24px; }
      .header-title { font-size: 24px; }
      .footer { padding: 24px 20px; }
    }
  </style>
</head>
<body>
  <div style="padding: 24px 16px;">
    <div class="email-wrapper">
      <div class="header">
        <div class="logo-container">
          <img src="${logoUrl}" alt="Neosenth Logo" class="logo">
        </div>
        <h1 class="header-title">Welcome to ViHi! 🎉</h1>
        <p class="header-subtitle">Beauty &amp; wellness, booked with confidence</p>
      </div>

      <div class="content">
        <div class="greeting">Hi ${name},</div>

        <p class="content-text">
          Welcome to <strong>ViHi</strong>! You can now book trusted beauty and wellness pros for at-home services — hair, makeup, nails, spa, skincare, grooming, and bridal — all from their video portfolios.
        </p>

        <div class="highlight-box">
          <p class="highlight-text">
            <strong>How it works</strong><br>
            Browse nearby pros, pick a service package and a time slot, and the pro comes to you. Your payment is held safely in escrow and released only when the service is done — so you're protected every step of the way.
          </p>
        </div>

        <p class="content-text">
          We're glad to have you with us. Open the app to find verified beauty and wellness pros near you and book your first service.
        </p>

        <div class="signature">
          <p class="signature-text">Best regards,</p>
          <p class="signature-name">The ViHi Team</p>
        </div>
      </div>

      <div class="footer">
        <p class="footer-brand">A product by Neosenth</p>
        
        <div class="social-links">
          <a href="https://x.com/vihi_app" target="_blank">X</a> •
          <a href="https://linkedin.com/company/neosenth" target="_blank">LinkedIn</a> •
          <a href="https://instagram.com/vihi_app" target="_blank">Instagram</a>
        </div>

        <p class="footer-meta">
          This email was sent to <strong>${email}</strong><br>
          <a href="${unsubscribeUrl}" class="footer-link">Unsubscribe</a> | 
          <a href="${siteUrl}/privacy" class="footer-link">Privacy Policy</a>
        </p>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

export function getWelcomeEmailText({ name }: WelcomeEmailProps): string {
  return `
Hi ${name},

Welcome to ViHi! You can now book trusted beauty and wellness pros for at-home services — hair, makeup, nails, spa, skincare, grooming, and bridal — all from their video portfolios.

How it works: browse nearby pros, pick a service package and a time slot, and the pro comes to you. Your payment is held safely in escrow and released only when the service is done.

Open the app to find verified beauty and wellness pros near you and book your first service.

Best regards,
The ViHi Team

---
A product by Neosenth
  `.trim();
}