import nodemailer from 'nodemailer';
import { getWelcomeEmailHTML, getWelcomeEmailText } from './templates/welcome';
import { getContactEmailHTML, getContactEmailText } from './templates/contact';

// Create reusable transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true', // false for STARTTLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    // Verify the SMTP server's TLS certificate by default. Only relays with a
    // self-signed cert should opt out, explicitly, via SMTP_TLS_REJECT_UNAUTHORIZED=false.
    rejectUnauthorized: process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== 'false',
  },
});

// Note: We do not verify the SMTP connection at module load time, so the build
// (which loads this module when analyzing API routes) does not try to connect.
// The connection is established on first send at runtime.

interface SendWelcomeEmailParams {
  name: string;
  email: string;
}

export async function sendWelcomeEmail({ name, email }: SendWelcomeEmailParams): Promise<boolean> {
  try {
    const info = await transporter.sendMail({
      from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_FROM}>`,
      to: email,
      subject: 'Welcome to ViHi Waitlist! 🎉',
      text: getWelcomeEmailText({ name, email }),
      html: getWelcomeEmailHTML({ name, email }),
      headers: {
        'X-Entity-Ref-ID': crypto.randomUUID(),
        'X-Mailer': 'ViHi Waitlist System',
      },
    });

    console.log('✅ Email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('❌ Email send failed:', error);
    return false;
  }
}

interface SendContactEmailParams {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactEmail({
  name,
  email,
  subject,
  message,
}: SendContactEmailParams): Promise<boolean> {
  try {
    const contactEmail = process.env.CONTACT_EMAIL || process.env.SMTP_FROM || 'hello@neosenth.com';
    
    const info = await transporter.sendMail({
      from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_FROM}>`,
      to: contactEmail,
      replyTo: email,
      subject: `Contact Form: ${subject}`,
      text: getContactEmailText({ name, email, subject, message }),
      html: getContactEmailHTML({ name, email, subject, message }),
      headers: {
        'X-Entity-Ref-ID': crypto.randomUUID(),
        'X-Mailer': 'ViHi Contact Form',
      },
    });

    console.log('✅ Contact email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('❌ Contact email send failed:', error);
    return false;
  }
}

// Test email function (for debugging)
export async function sendTestEmail(to: string): Promise<void> {
  try {
    await transporter.sendMail({
      from: `${process.env.SMTP_FROM_NAME} <${process.env.SMTP_FROM}>`,
      to,
      subject: 'Test Email from ViHi',
      text: 'This is a test email. If you received this, SMTP is working!',
      html: '<p>This is a test email. If you received this, <strong>SMTP is working!</strong></p>',
    });
    console.log('✅ Test email sent to:', to);
  } catch (error) {
    console.error('❌ Test email failed:', error);
    throw error;
  }
}