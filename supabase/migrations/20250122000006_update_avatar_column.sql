-- Update avatar_url column to handle base64 images (larger text)
ALTER TABLE public.profiles ALTER COLUMN avatar_url TYPE TEXT;

-- Clear existing avatar URLs
UPDATE public.profiles SET avatar_url = NULL;



