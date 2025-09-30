-- Create experiences table for portfolio
CREATE TABLE IF NOT EXISTS public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name TEXT NOT NULL,
  position TEXT NOT NULL,
  description TEXT,
  start_date TEXT,
  end_date TEXT,
  current BOOLEAN DEFAULT false,
  company_logo_url TEXT,
  certificate_url TEXT,
  external_link TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;

-- Public can read
CREATE POLICY IF NOT EXISTS "Public can view experiences"
ON public.experiences FOR SELECT USING (true);

-- Admin can manage
CREATE POLICY IF NOT EXISTS "Admin can manage experiences"
ON public.experiences FOR ALL USING (auth.uid() IS NOT NULL);

-- Trigger to auto update updated_at
CREATE OR REPLACE FUNCTION public.update_experiences_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END; $$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_experiences_updated_at ON public.experiences;
CREATE TRIGGER update_experiences_updated_at
BEFORE UPDATE ON public.experiences
FOR EACH ROW EXECUTE FUNCTION public.update_experiences_updated_at();
