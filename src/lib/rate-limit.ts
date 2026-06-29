import { RateLimiterMemory, type RateLimiterRes } from 'rate-limiter-flexible';

// Create rate limiter (5 requests per hour per IP)
const rateLimiter = new RateLimiterMemory({
  points: Number(process.env.RATE_LIMIT_MAX) || 5,
  duration: Number(process.env.RATE_LIMIT_WINDOW) || 3600, // 1 hour in seconds
  blockDuration: 3600, // Block for 1 hour after exceeding
});

export async function checkRateLimit(key: string): Promise<{ allowed: boolean; retryAfter?: number }> {
  try {
    await rateLimiter.consume(key);
    return { allowed: true };
  } catch (error: unknown) {
    const rateLimitError = error as Partial<RateLimiterRes>;
    if (typeof rateLimitError.msBeforeNext === 'number') {
      return {
        allowed: false,
        retryAfter: Math.ceil(rateLimitError.msBeforeNext / 1000), // Convert to seconds
      };
    }
    // If error is not rate limit related, allow request
    return { allowed: true };
  }
}

export function getRateLimitKey(ip: string): string {
  return `waitlist:${ip}`;
}
