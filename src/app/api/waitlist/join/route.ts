import { NextRequest, NextResponse } from 'next/server';
import {
  findLeadByEmail,
  createLead,
  markEmailSent,
  getWaitlistLeadsCount,
} from '@/lib/db';
import { sendWelcomeEmail } from '@/lib/email/smtp';
import { waitlistSchemaWithHoneypot } from '@/lib/validations/waitlist';
import { checkRateLimit, getRateLimitKey } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SOURCE = 'website';

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      'unknown';

    const rateLimitKey = getRateLimitKey(ip);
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
    const validation = waitlistSchemaWithHoneypot.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error.issues[0]?.message || 'Invalid input',
        },
        { status: 400 }
      );
    }

    const { name, email, website } = validation.data;

    if (website) {
      console.log('🤖 Bot detected (honeypot triggered):', email);
      return NextResponse.json({
        success: true,
        message: 'Welcome! Check your email.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const exists = await findLeadByEmail(normalizedEmail);

    if (exists) {
      return NextResponse.json(
        { success: false, error: 'This email is already on the waitlist.' },
        { status: 409 }
      );
    }

    const userAgent = request.headers.get('user-agent') || 'unknown';

    const { id: leadId } = await createLead({
      name,
      email: normalizedEmail,
      ipAddress: ip,
      userAgent,
      source: SOURCE,
      metadata: {
        referrer: request.headers.get('referer') ?? null,
        timestamp: new Date().toISOString(),
      },
    });

    sendWelcomeEmail({ name, email: normalizedEmail })
      .then((sent) => {
        if (sent) {
          markEmailSent(leadId).catch((err) =>
            console.error('Failed to update email_sent status:', err)
          );
        }
      })
      .catch((err) => console.error('Failed to send welcome email:', err));

    return NextResponse.json({
      success: true,
      message: 'Welcome! Check your email for confirmation.',
    });
  } catch (error: unknown) {
    console.error('Waitlist API error:', error);
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const total = await getWaitlistLeadsCount();

    return NextResponse.json({
      status: 'ok',
      database: 'connected',
      totalEntries: total,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Waitlist GET error:', error);
    return NextResponse.json(
      { status: 'error', database: 'disconnected' },
      { status: 500 }
    );
  }
}
