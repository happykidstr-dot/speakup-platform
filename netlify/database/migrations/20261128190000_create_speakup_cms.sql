-- SpeakUP against Hate V2.0 — Netlify Database (PostgreSQL) Baseline Schema
-- Automatically applied by Netlify Database on preview & production deploys.

CREATE TABLE IF NOT EXISTS speakup_cms_state (
  id TEXT PRIMARY KEY,
  schema_version INTEGER NOT NULL DEFAULT 2,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS speakup_audit_log_index (
  id TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actor_email TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  partner_id TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  summary TEXT NOT NULL
);
