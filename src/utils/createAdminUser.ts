import bcrypt from 'bcryptjs';
import { supabase } from '@/integrations/supabase/client';

export const createAdminUser = async (userId: string, password: string) => {
  try {
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    
    const { data, error } = await supabase
      .from('admin_users')
      .insert({
        user_id: userId,
        password_hash: passwordHash,
      })
      .select()
      .single();
    
    if (error) throw error;
    
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

// Helper function to update admin password
export const updateAdminPassword = async (userId: string, newPassword: string) => {
  try {
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(newPassword, saltRounds);
    
    const { data, error } = await supabase
      .from('admin_users')
      .update({ password_hash: passwordHash })
      .eq('user_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};