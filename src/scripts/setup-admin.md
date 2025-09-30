# Admin User Setup

To set up your initial admin user, you need to manually insert a record into the `admin_users` table in your Supabase database.

## Method 1: Using Supabase Dashboard SQL Editor

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Run this SQL query (replace 'your-user-id' and 'your-password' with your desired credentials):

```sql
-- Generate password hash (you'll need to replace the hash with actual bcrypt hash)
-- For password "admin123", the bcrypt hash would be something like:
-- $2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi

INSERT INTO public.admin_users (user_id, password_hash)
VALUES ('admin', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
```

## Method 2: Using bcrypt online tool

1. Go to an online bcrypt generator (like bcrypt-generator.com)
2. Enter your desired password
3. Generate the hash with salt rounds = 10
4. Use the generated hash in the SQL query above

## Method 3: Using the createAdminUser utility

You can also use the `createAdminUser` function from `src/utils/createAdminUser.ts` in your application code during development.

## Important Notes

- Make sure to use a strong password
- The user_id will be what you use to login (not an email)
- Once created, you can login with your user_id and password
- You can update your password later using the `updateAdminPassword` utility function

## Example Login Credentials (for testing)

After running the SQL above:
- User ID: `admin`
- Password: `admin123`

**Remember to change these credentials for production use!**