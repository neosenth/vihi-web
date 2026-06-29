-- vihi_web_db — persistence for the ViHi marketing site (vihi-web).
-- Backs the contact form and (dormant) waitlist. Applied once when the database
-- is provisioned. Replaces the old Firebase/Firestore store (D9).
CREATE EXTENSION IF NOT EXISTS pgcrypto; -- for gen_random_uuid()

-- Contact-form submissions (the live form).
CREATE TABLE IF NOT EXISTS contact_submissions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(255) NOT NULL,
  email         VARCHAR(255) NOT NULL,
  subject       VARCHAR(255) NOT NULL,
  message       TEXT NOT NULL,
  ip_address    VARCHAR(64),
  user_agent    TEXT,
  metadata      JSONB,
  email_sent    BOOLEAN NOT NULL DEFAULT FALSE,
  email_sent_at TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_email      ON contact_submissions(email);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at DESC);

-- Waitlist leads (dormant: site.ts waitlistEnabled=false, but route + table stay ready).
CREATE TABLE IF NOT EXISTS waitlist_leads (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(255) NOT NULL,
  email         VARCHAR(255) UNIQUE NOT NULL,
  ip_address    VARCHAR(64),
  user_agent    TEXT,
  source        VARCHAR(50) DEFAULT 'website',
  metadata      JSONB,
  email_sent    BOOLEAN NOT NULL DEFAULT FALSE,
  email_sent_at TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_waitlist_leads_email      ON waitlist_leads(email);
CREATE INDEX IF NOT EXISTS idx_waitlist_leads_created_at ON waitlist_leads(created_at DESC);
