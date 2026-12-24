/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `type` (text, not null) - 'contact' para el formulario de contacto, 'newsletter' para suscripciones
  - `name` (text) - nombre del remitente (newsletter solo envia email)
  - `email` (text, not null) - correo de contacto
  - `message` (text) - contenido del mensaje
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` + `authenticated` so visitors can submit.
- No SELECT grant: messages are private; only service_role can read them.
- INSERT-only policy for anon + authenticated WITH CHECK (true).
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL DEFAULT 'contact',
  name text,
  email text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
