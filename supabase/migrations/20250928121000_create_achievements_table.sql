-- Create achievements table for portfolio
CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  year TEXT,
  image_url TEXT,
  certificate_url TEXT,
  external_link TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;

-- Public can read
CREATE POLICY IF NOT EXISTS "Public can view achievements"
ON public.achievements FOR SELECT USING (true);

-- Admin can manage
CREATE POLICY IF NOT EXISTS "Admin can manage achievements"
ON public.achievements FOR ALL USING (auth.uid() IS NOT NULL);

-- Trigger to auto update updated_at
CREATE OR REPLACE FUNCTION public.update_achievements_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END; $$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_achievements_updated_at ON public.achievements;
CREATE TRIGGER update_achievements_updated_at
BEFORE UPDATE ON public.achievements
FOR EACH ROW EXECUTE FUNCTION public.update_achievements_updated_at();

