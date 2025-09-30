-- Fix storage bucket RLS policies for profile-images
-- Drop existing storage policies
DROP POLICY IF EXISTS "Public can view profile images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload profile images" ON storage.objects;
DROP POLICY IF EXISTS "Users can update their own profile images" ON storage.objects;

-- Create permissive storage policies
CREATE POLICY "Public can view profile images" ON storage.objects
FOR SELECT USING (bucket_id = 'profile-images');

-- Allow anyone to upload to profile-images bucket
CREATE POLICY "Anyone can upload profile images" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'profile-images');

-- Allow anyone to update profile images
CREATE POLICY "Anyone can update profile images" ON storage.objects
FOR UPDATE USING (bucket_id = 'profile-images') WITH CHECK (bucket_id = 'profile-images');

-- Allow anyone to delete profile images
CREATE POLICY "Anyone can delete profile images" ON storage.objects
FOR DELETE USING (bucket_id = 'profile-images');

-- Ensure the bucket exists and is public
INSERT INTO storage.buckets (id, name, public) 
VALUES ('profile-images', 'profile-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;



