interface ContactEmailProps {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function getContactEmailHTML({ name, email, subject, message }: ContactEmailProps): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://neosenth.com";
  const logoUrl = 'https://neosenth.com/neosenth-logo-200x200px.png';

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission</title>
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
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 48px 32px;
      text-align: center;
    }
    .logo-container {
      margin-bottom: 24px;
    }
    .logo {
      height: 48px;
      width: auto;
      filter: brightness(0) invert(1);
    }
    .header-title {
      color: #ffffff;
      font-size: 24px;
      font-weight: 700;
      margin: 0;
      letter-spacing: -0.5px;
    }
    .content {
      padding: 40px 32px;
    }
    .content-section {
      margin-bottom: 32px;
    }
    .content-section:last-child {
      margin-bottom: 0;
    }
    .label {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #6b7280;
      margin-bottom: 8px;
      display: block;
    }
    .value {
      font-size: 16px;
      color: #111827;
      line-height: 1.6;
    }
    .message-box {
      background-color: #f9fafb;
      border-left: 4px solid #667eea;
      padding: 20px;
      border-radius: 8px;
      margin-top: 12px;
    }
    .message-text {
      font-size: 15px;
      color: #374151;
      white-space: pre-wrap;
      line-height: 1.7;
    }
    .divider {
      height: 1px;
      background: linear-gradient(to right, transparent, #e5e7eb, transparent);
      margin: 32px 0;
    }
    .footer {
      background-color: #f9fafb;
      padding: 32px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
    }
    .footer-text {
      font-size: 13px;
      color: #6b7280;
      margin: 0;
      line-height: 1.6;
    }
    .footer-link {
      color: #667eea;
      text-decoration: none;
      font-weight: 500;
    }
    .footer-link:hover {
      text-decoration: underline;
    }
    .action-button {
      display: inline-block;
      margin-top: 24px;
      padding: 12px 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: #ffffff;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 14px;
    }
    @media only screen and (max-width: 600px) {
      .content { padding: 24px 20px; }
      .header { padding: 32px 24px; }
      .header-title { font-size: 20px; }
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
        <h1 class="header-title">New Contact Form Submission</h1>
      </div>

      <div class="content">
        <div class="content-section">
          <span class="label">From</span>
          <div class="value">
            <strong>${name}</strong><br>
            <a href="mailto:${email}" style="color: #667eea; text-decoration: none;">${email}</a>
          </div>
        </div>

        <div class="divider"></div>

        <div class="content-section">
          <span class="label">Subject</span>
          <div class="value">${subject}</div>
        </div>

        <div class="divider"></div>

        <div class="content-section">
          <span class="label">Message</span>
          <div class="message-box">
            <div class="message-text">${message}</div>
          </div>
        </div>

        <div style="text-align: center;">
          <a href="mailto:${email}" class="action-button">Reply to ${name}</a>
        </div>
      </div>

      <div class="footer">
        <p class="footer-text">
          This message was sent from the <a href="${siteUrl}/contact" class="footer-link">ViHi contact form</a>.<br>
          <a href="${siteUrl}" class="footer-link">Visit ViHi</a> | 
          <a href="${siteUrl}/privacy" class="footer-link">Privacy Policy</a>
        </p>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

export function getContactEmailText({ name, email, subject, message }: ContactEmailProps): string {
  return `
New Contact Form Submission

From: ${name} <${email}>
Subject: ${subject}

Message:
${message}

---
This message was sent from the ViHi contact form.
  `.trim();
}
