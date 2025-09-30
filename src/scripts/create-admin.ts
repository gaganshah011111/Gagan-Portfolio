import { supabase } from '@/integrations/supabase/client';
import bcrypt from 'bcryptjs';

// This script creates an admin user in the database
// Run this once to create your admin account
async function createAdmin() {
  const email = 'gaganshah011111@gmail.com';
  const password = 'admin2024'; // You can change this password later
  
  try {
    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Insert into admin_users table
    const { data, error } = await supabase
      .from('admin_users')
      .insert([
        {
          user_id: email,
          password_hash: hashedPassword
        }
      ])
      .select();
    
    if (error) {
      console.error('Error creating admin user:', error);
    } else {
      console.log('Admin user created successfully:', data);
      console.log(`Email: ${email}`);
      console.log(`Password: ${password}`);
    }
  } catch (err) {
    console.error('Error:', err);
  }
}

// Uncomment to run
// createAdmin();