
CREATE TABLE IF NOT EXISTS auth_scaffold_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL CHECK (email = lower(email)),
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS auth_scaffold_users_email_idx ON auth_scaffold_users (email);


ALTER TABLE auth_scaffold_users ENABLE ROW LEVEL SECURITY;