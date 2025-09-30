-- Create music bucket for background music uploads
INSERT INTO storage.buckets (id, name, public) 
VALUES ('music', 'music', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Public can view music files" ON storage.objects;
DROP POLICY IF EXISTS "Admin can upload music files" ON storage.objects;
DROP POLICY IF EXISTS "Admin can update music files" ON storage.objects;
DROP POLICY IF EXISTS "Admin can delete music files" ON storage.objects;

-- Allow public access to music files
CREATE POLICY "Public can view music files" ON storage.objects
FOR SELECT USING (bucket_id = 'music');

-- Allow authenticated users to upload music files
CREATE POLICY "Admin can upload music files" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'music' 
  AND auth.uid() IS NOT NULL
);

-- Allow users to update music files
CREATE POLICY "Admin can update music files" ON storage.objects
FOR UPDATE USING (
  bucket_id = 'music' 
  AND auth.uid() IS NOT NULL
);

-- Allow users to delete music files
CREATE POLICY "Admin can delete music files" ON storage.objects
FOR DELETE USING (
  bucket_id = 'music' 
  AND auth.uid() IS NOT NULL
);

