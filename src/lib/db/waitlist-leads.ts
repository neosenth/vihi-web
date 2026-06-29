import { getPool } from './pool';
import type { WaitlistLeadCreateInput } from './types';

export async function findLeadByEmail(email: string): Promise<boolean> {
  const { rowCount } = await getPool().query(
    `SELECT 1 FROM waitlist_leads WHERE email = $1 LIMIT 1`,
    [email.toLowerCase().trim()]
  );
  return (rowCount ?? 0) > 0;
}

export async function createLead(
  input: WaitlistLeadCreateInput
): Promise<{ id: string }> {
  const { rows } = await getPool().query<{ id: string }>(
    `INSERT INTO waitlist_leads
       (name, email, ip_address, user_agent, source, metadata)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id`,
    [
      input.name,
      input.email,
      input.ipAddress,
      input.userAgent,
      input.source,
      input.metadata ?? null,
    ]
  );
  return { id: rows[0].id };
}

export async function markEmailSent(leadId: string): Promise<void> {
  await getPool().query(
    `UPDATE waitlist_leads SET email_sent = TRUE, email_sent_at = NOW() WHERE id = $1`,
    [leadId]
  );
}

export async function getWaitlistLeadsCount(): Promise<number> {
  const { rows } = await getPool().query<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM waitlist_leads`
  );
  return Number(rows[0].count);
}
