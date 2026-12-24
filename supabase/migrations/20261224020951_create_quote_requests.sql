/*
# Create quote_requests table (single-tenant, no auth)

1. New Tables
- `quote_requests`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - nombre del contacto
  - `email` (text, not null) - correo de contacto
  - `phone` (text) - telefono opcional
  - `company` (text) - empresa opcional
  - `services` (jsonb, not null) - lista de servicios seleccionados en el cotizador
  - `budget` (text, not null) - rango de presupuesto elegido
  - `timeline` (text) - plazo estimado
  - `message` (text) - descripcion del proyecto
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `quote_requests`.
- Grant INSERT to `anon` + `authenticated` so visitors can submit quotes.
- No SELECT grant: submissions are private; only service_role (server) can read them.
- INSERT-only policy for anon + authenticated WITH CHECK (true): the form is public,
  but nobody can read or modify other people's submissions through the Data API.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  company text,
  services jsonb NOT NULL DEFAULT '[]'::jsonb,
  budget text NOT NULL,
  timeline text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON quote_requests TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_quote_requests" ON quote_requests;
CREATE POLICY "anon_insert_quote_requests"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);
