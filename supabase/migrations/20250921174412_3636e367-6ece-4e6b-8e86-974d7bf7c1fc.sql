-- Create admin user
INSERT INTO public.admin_users (user_id, password_hash) 
VALUES ('gaganshah011111@gmail.com', '$2a$10$rQ8KjZxGOqM5QjQxGOqM5O9vY7CyGXxGOqM5QjQxGOqM5QjQxGOqM5O')
ON CONFLICT (user_id) DO NOTHING;