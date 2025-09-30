-- Create profiles table
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create projects table
CREATE TABLE public.projects (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  demo_link TEXT,
  github_link TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create skills table
CREATE TABLE public.skills (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced', 'Expert')),
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create resumes table
CREATE TABLE public.resumes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  uploaded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;

-- Create storage bucket for avatars and project images
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('project-images', 'project-images', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('resumes', 'resumes', true);

-- RLS Policies for public read access
CREATE POLICY "Public can view profiles" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Public can view projects" ON public.projects FOR SELECT USING (true);  
CREATE POLICY "Public can view skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Public can view resumes" ON public.resumes FOR SELECT USING (true);

-- RLS Policies for authenticated admin access
CREATE POLICY "Admin can manage profiles" ON public.profiles 
FOR ALL USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can manage projects" ON public.projects 
FOR ALL USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can manage skills" ON public.skills 
FOR ALL USING (auth.uid() IS NOT NULL);

CREATE POLICY "Admin can manage resumes" ON public.resumes 
FOR ALL USING (auth.uid() IS NOT NULL);

-- Storage policies for avatars
CREATE POLICY "Public can view avatars" ON storage.objects 
FOR SELECT USING (bucket_id = 'avatars');

CREATE POLICY "Admin can upload avatars" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin can update avatars" ON storage.objects 
FOR UPDATE USING (bucket_id = 'avatars' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin can delete avatars" ON storage.objects 
FOR DELETE USING (bucket_id = 'avatars' AND auth.uid() IS NOT NULL);

-- Storage policies for project images
CREATE POLICY "Public can view project images" ON storage.objects 
FOR SELECT USING (bucket_id = 'project-images');

CREATE POLICY "Admin can upload project images" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'project-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin can update project images" ON storage.objects 
FOR UPDATE USING (bucket_id = 'project-images' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin can delete project images" ON storage.objects 
FOR DELETE USING (bucket_id = 'project-images' AND auth.uid() IS NOT NULL);

-- Storage policies for resumes
CREATE POLICY "Public can view resumes" ON storage.objects 
FOR SELECT USING (bucket_id = 'resumes');

CREATE POLICY "Admin can upload resumes" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'resumes' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin can update resumes" ON storage.objects 
FOR UPDATE USING (bucket_id = 'resumes' AND auth.uid() IS NOT NULL);

CREATE POLICY "Admin can delete resumes" ON storage.objects 
FOR DELETE USING (bucket_id = 'resumes' AND auth.uid() IS NOT NULL);

-- Function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_skills_updated_at
  BEFORE UPDATE ON public.skills
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();