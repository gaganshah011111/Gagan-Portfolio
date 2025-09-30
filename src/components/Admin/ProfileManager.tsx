import { useState, useEffect } from 'react';
import { useProfile, useUpdateProfile } from '@/hooks/useProfile';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Upload, Loader2, User, Briefcase, FileText, Image } from 'lucide-react';

export default function ProfileManager() {
  const { user } = useAuth();
  const { data: profile, isLoading } = useProfile(user?.user_id);
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();
  
  // Profile form data state
  const [formData, setFormData] = useState({
    full_name: '',
    bio: '',
    avatar_url: '',
    job_title: '',
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        bio: profile.bio || '',
        avatar_url: profile.avatar_url || '',
        job_title: profile.job_title || 'DIGITAL PRODUCT DESIGNER',
      });
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      console.log('Updating profile with data:', {
        id: profile?.id || crypto.randomUUID(),
        user_id: user!.user_id,
        ...formData,
      });
      
      await updateProfile.mutateAsync({
        id: profile?.id || crypto.randomUUID(),
        user_id: user!.user_id, // Use user_id (email) instead of id
        ...formData,
      });
      
      console.log('Profile updated successfully');
      console.log('Updated profile data:', {
        id: profile?.id,
        user_id: user!.user_id,
        avatar_url: formData.avatar_url,
        full_name: formData.full_name,
        job_title: formData.job_title
      });
      
      toast({
        title: 'Success',
        description: 'Profile updated successfully!',
      });
    } catch (error: any) {
      console.error('Profile update error:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to update profile',
        variant: 'destructive',
      });
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      
      if (!event.target.files || event.target.files.length === 0) {
        console.log('No file selected');
        return;
      }
      
      const file = event.target.files[0];
      console.log('Selected file:', file.name, file.size, file.type);
      
      // Convert file to base64 for direct database storage
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const base64String = e.target?.result as string;
          console.log('File converted to base64, length:', base64String.length);
          
          // Update form data with base64 string
          const updatedFormData = { ...formData, avatar_url: base64String };
          setFormData(updatedFormData);
          
          console.log('Form data updated with base64 avatar');
          
          toast({
            title: 'Success',
            description: 'Avatar uploaded! Click "Update Profile" to save.',
          });
        } catch (error) {
          console.error('Base64 conversion error:', error);
          toast({
            title: 'Error',
            description: 'Failed to process image',
            variant: 'destructive',
          });
        } finally {
          setUploading(false);
        }
      };
      
      reader.readAsDataURL(file);
      
    } catch (error: any) {
      console.error('Avatar upload error:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to upload avatar',
        variant: 'destructive',
      });
      setUploading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Avatar Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="w-5 h-5" />
            Profile Photo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-border shadow-lg flex-shrink-0">
              {formData.avatar_url ? (
                <img
                  src={formData.avatar_url}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error('Avatar image failed to load:', formData.avatar_url);
                    e.currentTarget.style.display = 'none';
                  }}
                  onLoad={() => {
                    console.log('Avatar image loaded successfully:', formData.avatar_url);
                  }}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                  <span className="text-2xl sm:text-4xl font-bold text-primary">
                    {formData.full_name?.charAt(0) || 'U'}
                  </span>
                </div>
              )}
            </div>
            
            <div className="space-y-2 w-full sm:w-auto text-center sm:text-left">
              <Label htmlFor="avatar-upload" className="cursor-pointer">
                <Button
                  type="button"
                  variant="outline"
                  disabled={uploading}
                  className="cursor-pointer w-full sm:w-auto"
                  asChild
                >
                  <span>
                    {uploading ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4 mr-2" />
                    )}
                    Upload New Photo
                  </span>
                </Button>
              </Label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
              <p className="text-xs sm:text-sm text-muted-foreground">
                Recommended: Square image, at least 400x400px
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Basic Information Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Basic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name *</Label>
              <Input
                id="full_name"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                placeholder="Enter your full name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="job_title">Job Title *</Label>
              <Input
                id="job_title"
                value={formData.job_title}
                onChange={(e) => setFormData({ ...formData, job_title: e.target.value })}
                placeholder="e.g., Software Developer, UX Designer"
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Professional Summary Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Professional Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio / About Me *</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Tell us about yourself, your skills, experience, and what makes you unique..."
              rows={6}
              required
            />
            <p className="text-sm text-muted-foreground">
              Write a compelling summary that highlights your expertise and personality. 
              This will be displayed on your portfolio.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Action Section */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setFormData({
                  full_name: profile?.full_name || '',
                  bio: profile?.bio || '',
                  avatar_url: profile?.avatar_url || '',
                  job_title: profile?.job_title || 'DIGITAL PRODUCT DESIGNER',
                });
                toast({
                  title: 'Reset',
                  description: 'Form has been reset to original values.',
                });
              }}
              className="flex-1"
            >
              Reset Changes
            </Button>
            <Button
              type="submit"
              disabled={updateProfile.isPending}
              className="flex-1"
              onClick={handleSubmit}
            >
              {updateProfile.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Updating Profile...
                </>
              ) : (
                'Save Profile'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}