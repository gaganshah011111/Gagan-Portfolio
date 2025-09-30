-- Fix profiles table to work with custom admin authentication
-- Drop the foreign key constraint to auth.users since we're using custom admin system
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_user_id_fkey;

-- Change user_id column to TEXT to match admin_users table
ALTER TABLE public.profiles ALTER COLUMN user_id TYPE TEXT;

-- Drop existing RLS policies
DROP POLICY IF EXISTS "Public can view profiles" ON public.profiles;
DROP POLICY IF EXISTS "Admin can manage profiles" ON public.profiles;
DROP POLICY IF EXISTS "Allow profile management" ON public.profiles;

-- Create new RLS policies that work with custom admin system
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

-- Update the audit trigger to work with the new schema
DROP TRIGGER IF EXISTS profiles_audit_trigger ON public.profiles;
CREATE TRIGGER profiles_audit_trigger
  AFTER INSERT OR UPDATE OR DELETE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.create_audit_log();
