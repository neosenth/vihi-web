import { z } from 'zod';

export const waitlistSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes')
    .trim(),
  email: z
    .string()
    .email('Please enter a valid email address')
    .toLowerCase()
    .trim()
    .max(255, 'Email is too long'),
});

export type WaitlistFormData = z.infer<typeof waitlistSchema>;

// Honeypot field (bot detection)
export const waitlistSchemaWithHoneypot = waitlistSchema.extend({
  website: z.string().max(0).optional(), // Should always be empty
});