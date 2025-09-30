-- Create music table for background music
CREATE TABLE IF NOT EXISTS public.music (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  artist TEXT,
  file_url TEXT NOT NULL,
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.music ENABLE ROW LEVEL SECURITY;

-- Public can read
CREATE POLICY IF NOT EXISTS "Public can view music"
ON public.music FOR SELECT USING (true);

-- Admin can manage
CREATE POLICY IF NOT EXISTS "Admin can manage music"
ON public.music FOR ALL USING (auth.uid() IS NOT NULL);

-- Trigger to auto update updated_at
CREATE OR REPLACE FUNCTION public.update_music_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END; $$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_music_updated_at ON public.music;
CREATE TRIGGER update_music_updated_at
BEFORE UPDATE ON public.music
FOR EACH ROW EXECUTE FUNCTION public.update_music_updated_at();
