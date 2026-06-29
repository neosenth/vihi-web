import { getPool } from './pool';
import type { ContactSubmissionCreateInput } from './types';

export async function createContactSubmission(
  input: ContactSubmissionCreateInput
): Promise<{ id: string }> {
  const { rows } = await getPool().query<{ id: string }>(
    `INSERT INTO contact_submissions
       (name, email, subject, message, ip_address, user_agent, metadata)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id`,
    [
      input.name,
      input.email,
      input.subject,
      input.message,
      input.ipAddress,
      input.userAgent,
      input.metadata ?? null,
    ]
  );
  return { id: rows[0].id };
}

export async function markContactEmailSent(submissionId: string): Promise<void> {
  await getPool().query(
    `UPDATE contact_submissions SET email_sent = TRUE, email_sent_at = NOW() WHERE id = $1`,
    [submissionId]
  );
}

export async function getContactSubmissionsCount(): Promise<number> {
  const { rows } = await getPool().query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM contact_submissions`
  );
  return Number(rows[0].count);
}
