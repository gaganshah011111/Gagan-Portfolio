import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import bcrypt from 'bcryptjs';

interface CustomUser {
  id: string;
  user_id: string;
}

interface AuthContextType {
  user: CustomUser | null;
  loading: boolean;
  signIn: (userId: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => ({ error: null }),
  signOut: async () => {},
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session in localStorage
    const storedUser = localStorage.getItem('admin_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    // One-time seed of admin user if missing (requested by owner)
    (async () => {
      try {
        const alreadySeeded = localStorage.getItem('admin_seeded_v1');
        if (!alreadySeeded) {
          const email = 'gaganshah011111@gmail.com';
          const { data: existing } = await supabase
            .from('admin_users')
            .select('id')
            .eq('user_id', email)
            .maybeSingle();

          if (!existing) {
            const hashed = await bcrypt.hash('Admin@2025!', 10);
            const { error: insertError } = await supabase
              .from('admin_users')
              .insert({ user_id: email, password_hash: hashed });
            if (!insertError) {
              localStorage.setItem('admin_seeded_v1', 'true');
              console.log('Admin user seeded');
            } else {
              console.warn('Admin seed failed:', insertError.message);
            }
          } else {
            localStorage.setItem('admin_seeded_v1', 'true');
          }
        }
      } catch (e) {
        console.warn('Admin seed error:', e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signIn = async (userId: string, password: string) => {
    try {
      // Fetch admin user from custom table
      const { data: adminUser, error } = await supabase
        .from('admin_users')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error || !adminUser) {
        return { error: { message: "Invalid credentials" } };
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, adminUser.password_hash);
      
      if (!isValidPassword) {
        return { error: { message: "Invalid credentials" } };
      }

      // Set user in state and localStorage
      const user = { id: adminUser.id, user_id: adminUser.user_id };
      setUser(user);
      localStorage.setItem('admin_user', JSON.stringify(user));

      return { error: null };
    } catch (error: any) {
      return { error: { message: error.message || "Login failed" } };
    }
  };

  const signOut = async () => {
    setUser(null);
    localStorage.removeItem('admin_user');
    // Redirect to home page after sign out
    window.location.href = '/';
  };

  const value = {
    user,
    loading,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};