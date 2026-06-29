import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email/smtp';
import { contactSchemaWithHoneypot } from '@/lib/validations/contact';
import { checkRateLimit } from '@/lib/rate-limit';
import {
  createContactSubmission,
  markContactEmailSent,
} from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getContactRateLimitKey(ip: string): string {
  return `contact:${ip}`;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      'unknown';

    const rateLimitKey = getContactRateLimitKey(ip);
    const { allowed, retryAfter } = await checkRateLimit(rateLimitKey);

    if (!allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many requests. Please try again in ${retryAfter} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const validation = contactSchemaWithHoneypot.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error.issues[0]?.message || 'Invalid input',
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website } = validation.data;

    // Honeypot check
    if (website) {
      console.log('🤖 Bot detected (honeypot triggered):', email);
      return NextResponse.json({
        success: true,
        message: 'Message sent successfully.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const userAgent = request.headers.get('user-agent') || 'unknown';

    // 1. Save submission to Firebase first (so we have a record even if email fails)
    const { id: submissionId } = await createContactSubmission({
      name,
      email: normalizedEmail,
      subject,
      message,
      ipAddress: ip,
      userAgent,
      metadata: {
        referrer: request.headers.get('referer') ?? null,
        timestamp: new Date().toISOString(),
      },
    });

    // 2. Send contact email
    const emailSent = await sendContactEmail({
      name,
      email: normalizedEmail,
      subject,
      message,
    });

    if (emailSent) {
      markContactEmailSent(submissionId).catch((err) =>
        console.error('Failed to update contact email_sent status:', err)
      );
    } else {
      console.error('Failed to send contact email; submission saved with id:', submissionId);
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to send message. Please try again later.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Your message has been sent successfully. We\'ll get back to you soon!',
    });
  } catch (error: unknown) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}
