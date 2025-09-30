-- Create contact_info table for managing contact information
CREATE TABLE IF NOT EXISTS public.contact_info (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    location TEXT,
    linkedin_url TEXT,
    github_url TEXT,
    website_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.contact_info ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Public can view contact info" ON public.contact_info FOR SELECT USING (true);

CREATE POLICY "Admin can manage contact info" ON public.contact_info 
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE admin_users.user_id = contact_info.user_id
  )
) WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE admin_users.user_id = contact_info.user_id
  )
);

-- Create audit trigger
CREATE TRIGGER contact_info_audit_trigger
  AFTER INSERT OR UPDATE OR DELETE ON public.contact_info
  FOR EACH ROW EXECUTE FUNCTION public.create_audit_log();

-- Insert default contact info
INSERT INTO public.contact_info (user_id, email, phone, location, linkedin_url, github_url, website_url)
VALUES ('gaganshah011111@gmail.com', 'gaganshah011111@gmail.com', '+1 (555) 123-4567', 'San Francisco, CA', '', '', '');
