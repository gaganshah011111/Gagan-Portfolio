-- Add job_title field to profiles table
ALTER TABLE public.profiles ADD COLUMN job_title TEXT;

-- Update existing profiles with default job title
UPDATE public.profiles SET job_title = 'DIGITAL PRODUCT DESIGNER' WHERE job_title IS NULL;




