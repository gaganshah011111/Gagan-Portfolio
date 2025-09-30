-- Update RLS policy to allow admin operations on profiles
DROP POLICY IF EXISTS "Admin can manage profiles" ON public.profiles;

CREATE POLICY "Allow profile management" ON public.profiles
FOR ALL USING (true) WITH CHECK (true);

-- Create security definer function to check admin status
CREATE OR REPLACE FUNCTION public.is_admin_user(email_to_check TEXT)
RETURNS BOOLEAN
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE user_id = email_to_check
  );
END;
$$;