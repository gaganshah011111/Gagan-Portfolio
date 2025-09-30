-- Comprehensive fix for profiles table type mismatch
-- This handles the text = uuid error you're seeing

-- First, let's check what constraints exist
SELECT conname, contype, confrelid::regclass 
FROM pg_constraint 
WHERE conrelid = 'public.profiles'::regclass;

-- Drop all foreign key constraints on profiles table
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_user_id_fkey;
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_pkey;

-- Change user_id column to TEXT and remove any UUID constraints
ALTER TABLE public.profiles ALTER COLUMN user_id TYPE TEXT USING user_id::TEXT;

-- Recreate primary key constraint
ALTER TABLE public.profiles ADD CONSTRAINT profiles_pkey PRIMARY KEY (id);

-- Drop all existing RLS policies
DROP POLICY IF EXISTS "Public can view profiles" ON public.profiles;
DROP POLICY IF EXISTS "Admin can manage profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow profile management" ON public.profiles;

-- Create new RLS policies that work with TEXT user_id
CREATE POLICY "Public can view profiles" ON public.profiles FOR SELECT USING (true);

CREATE POLICY "Admin can manage profiles" ON public.profiles 
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE admin_users.user_id = profiles.user_id
  )
) WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE admin_users.user_id = profiles.user_id
  )
);

-- Verify the table structure
\d public.profiles;












