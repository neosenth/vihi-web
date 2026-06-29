import { Pool } from 'pg';

/**
 * Lazily-initialized singleton pg Pool for the marketing site (vihi_web_db).
 *
 * The pool does not open a connection until the first query, so importing this
 * module during `next build` (when route handlers are analyzed) never dials the DB.
 * Connection details come from discrete DB_* env vars to match the rest of the
 * ViHi backend convention; injected via k8s ExternalSecret at runtime.
 */
let pool: Pool | undefined;

export function getPool(): Pool {
  if (!pool) {
    const sslmode = (process.env.DB_SSLMODE ?? 'disable').toLowerCase();
    const ssl =
      sslmode === 'disable' || sslmode === ''
        ? false
        : { rejectUnauthorized: sslmode === 'verify-full' || sslmode === 'verify-ca' };

    pool = new Pool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'vihi_web_db',
      ssl,
      max: Number(process.env.DB_MAX_OPEN_CONNS) || 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });

    // Never let an idle-client error crash the process.
    pool.on('error', (err) => console.error('pg pool error:', err));
  }
  return pool;
}
