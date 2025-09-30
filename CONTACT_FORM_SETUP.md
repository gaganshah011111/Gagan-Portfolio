# Contact Form Setup Guide

## Current Status
The contact form is now working with multiple fallback options:

1. **Primary**: Supabase Edge Function with Resend
2. **Fallback**: Opens default email client with pre-filled message
3. **Direct**: Clickable email link in contact information

## To Enable Full Email Functionality

### Option 1: Set up Resend (Recommended)
1. Go to [Resend.com](https://resend.com) and create an account
2. Get your API key from the dashboard
3. Add it to your Supabase project environment variables:
   ```bash
   supabase secrets set RESEND_API_KEY=your_api_key_here
   ```
4. Deploy the edge function:
   ```bash
   supabase functions deploy send-contact-email
   ```

### Option 2: Use Alternative Email Service
Replace the Resend integration in `supabase/functions/send-contact-email/index.ts` with:
- SendGrid
- Nodemailer with Gmail
- AWS SES
- Or any other email service

## Current Features
✅ Form validation
✅ Loading states
✅ Error handling
✅ Fallback to mailto links
✅ Direct email links
✅ Toast notifications
✅ Form reset after submission

## Testing
The form will work immediately with the fallback mailto functionality. Users can:
1. Fill out the form and click "Send Message"
2. If the edge function fails, their email client opens with a pre-filled message
3. Or they can click the email address directly to send an email

## Troubleshooting
- Check browser console for error messages
- Verify Supabase edge function is deployed
- Ensure RESEND_API_KEY is set in Supabase secrets
- Test with different email clients
