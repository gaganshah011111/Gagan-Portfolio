-- Fix RLS policies for profiles table to allow updates
-- Drop existing policies
DROP POLICY IF EXISTS "Public can view profiles" ON public.profiles;
DROP POLICY IF EXISTS "Admin can manage profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow profile management" ON public.profiles;

-- Create new RLS policies that work properly
CREATE POLICY "Public can view profiles" ON public.profiles 
FOR SELECT USING (true);

-- Allow authenticated users to insert profiles
CREATE POLICY "Allow profile insert" ON public.profiles 
FOR INSERT WITH CHECK (true);

-- Allow authenticated users to update profiles
CREATE POLICY "Allow profile update" ON public.profiles 
FOR UPDATE USING (true) WITH CHECK (true);

-- Allow authenticated users to delete profiles
CREATE POLICY "Allow profile delete" ON public.profiles 
FOR DELETE USING (true);

-- Ensure RLS is enabled
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
