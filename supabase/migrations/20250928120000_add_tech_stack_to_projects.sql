-- Add tech_stack to projects as an array of text labels
ALTER TABLE public.projects
ADD COLUMN IF NOT EXISTS tech_stack TEXT[];

-- Backfill existing rows with empty arrays instead of null if desired
-- UPDATE public.projects SET tech_stack = ARRAY[]::TEXT[] WHERE tech_stack IS NULL;

