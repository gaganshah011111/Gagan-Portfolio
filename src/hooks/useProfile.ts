import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Profile {
  id: string;
  user_id: string;
  full_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  job_title: string | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string | null;
  demo_link: string | null;
  github_link: string | null;
  image_url: string | null;
  tech_stack: string[] | null;
  created_at: string;
  updated_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string | null;
  year: string | null;
  image_url: string | null;
  certificate_url: string | null;
  external_link: string | null;
  created_at: string;
  updated_at: string;
}

export interface Experience {
  id: string;
  company_name: string;
  position: string;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  current: boolean;
  company_logo_url: string | null;
  certificate_url: string | null;
  external_link: string | null;
  created_at: string;
  updated_at: string;
}


export interface Skill {
  id: string;
  name: string;
  level: string;
  category: string | null;
  created_at: string;
  updated_at: string;
}

export interface Resume {
  id: string;
  file_name: string;
  file_url: string;
  uploaded_at: string;
}

export interface ContactInfo {
  id: string;
  user_id: string;
  email: string | null;
  phone: string | null;
  location: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  website_url: string | null;
  created_at: string;
  updated_at: string;
}

export const useProfile = (userId?: string) => {
  return useQuery({
    queryKey: ['profile', userId ?? 'public-default'],
    retry: false,
    queryFn: async () => {
      // Fetch a deterministic single profile
      if (userId) {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', userId)
          .limit(1)
          .single();

        if (error && error.code !== 'PGRST116') throw error; // PGRST116: No rows
        return (data ?? null) as Profile | null;
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('updated_at', { ascending: false })
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return (data ?? null) as Profile | null;
    },
  });
};

export const useProjects = () => {
  return useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as Project[];
    },
  });
};

export const useAchievements = () => {
  return useQuery({
    queryKey: ['achievements'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('achievements')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data as Achievement[];
    },
  });
};

export const useExperiences = () => {
  return useQuery({
    queryKey: ['experiences'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('experiences')
        .select('*')
        .order('start_date', { ascending: false });
      if (error) throw error;
      return data as Experience[];
    },
  });
};


export const useSkills = () => {
  return useQuery({
    queryKey: ['skills'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('name');
      
      if (error) throw error;
      return data as Skill[];
    },
  });
};

export const useResumes = () => {
  return useQuery({
    queryKey: ['resumes'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .order('uploaded_at', { ascending: false });
      
      if (error) throw error;
      return data as Resume[];
    },
  });
};

export const useContactInfo = () => {
  return useQuery({
    queryKey: ['contact_info'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('contact_info')
        .select('*')
        .maybeSingle();
      
      if (error) throw error;
      return data as ContactInfo | null;
    },
  });
};

export const useUpdateContactInfo = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (contactInfo: Partial<ContactInfo> & { user_id: string }) => {
      console.log('useUpdateContactInfo: Updating contact info with data:', contactInfo);
      
      // First check if contact info exists
      const { data: existingContactInfo } = await supabase
        .from('contact_info')
        .select('id')
        .eq('user_id', contactInfo.user_id)
        .maybeSingle();
      
      let result;
      if (existingContactInfo) {
        // Update existing contact info
        console.log('useUpdateContactInfo: Updating existing contact info with ID:', existingContactInfo.id);
        const { data, error } = await supabase
          .from('contact_info')
          .update({
            email: contactInfo.email,
            phone: contactInfo.phone,
            location: contactInfo.location,
            linkedin_url: contactInfo.linkedin_url,
            github_url: contactInfo.github_url,
            website_url: contactInfo.website_url,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingContactInfo.id)
          .select()
          .single();
        
        if (error) {
          console.error('useUpdateContactInfo: Update error:', error);
          throw error;
        }
        result = data;
      } else {
        // Insert new contact info
        console.log('useUpdateContactInfo: Creating new contact info');
        const { data, error } = await supabase
          .from('contact_info')
          .insert({
            user_id: contactInfo.user_id,
            email: contactInfo.email,
            phone: contactInfo.phone,
            location: contactInfo.location,
            linkedin_url: contactInfo.linkedin_url,
            github_url: contactInfo.github_url,
            website_url: contactInfo.website_url
          })
          .select()
          .single();
        
        if (error) {
          console.error('useUpdateContactInfo: Insert error:', error);
          throw error;
        }
        result = data;
      }
      
      console.log('useUpdateContactInfo: Contact info updated successfully:', result);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contact_info'] });
    },
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (profile: Partial<Profile> & { user_id: string }) => {
      console.log('useUpdateProfile: Updating profile with data:', profile);
      
      // First check if profile exists
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', profile.user_id)
        .maybeSingle();
      
      let result;
      if (existingProfile) {
        // Update existing profile
        console.log('useUpdateProfile: Updating existing profile with ID:', existingProfile.id);
        const { data, error } = await supabase
          .from('profiles')
          .update({
            full_name: profile.full_name,
            bio: profile.bio,
            avatar_url: profile.avatar_url,
            job_title: profile.job_title,
            updated_at: new Date().toISOString()
          })
          .eq('id', existingProfile.id)
          .select()
          .single();
        
        if (error) {
          console.error('useUpdateProfile: Update error:', error);
          throw error;
        }
        result = data;
      } else {
        // Insert new profile
        console.log('useUpdateProfile: Creating new profile');
        const { data, error } = await supabase
          .from('profiles')
          .insert({
            user_id: profile.user_id,
            full_name: profile.full_name,
            bio: profile.bio,
            avatar_url: profile.avatar_url,
            job_title: profile.job_title
          })
          .select()
          .single();
        
        if (error) {
          console.error('useUpdateProfile: Insert error:', error);
          throw error;
        }
        result = data;
      }
      
      console.log('useUpdateProfile: Profile updated successfully:', result);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};