# Direct Email Setup Guide

This guide will help you set up direct email sending for your contact form without requiring users to open their email client.

## Option 1: EmailJS (Recommended - Free)

### Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### Step 2: Create Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Note down your **Service ID**

### Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template content:

```
Subject: New Contact from {{from_name}}

Hello,

You have received a new message through your portfolio contact form:

Name: {{from_name}}
Email: {{from_email}}
Message: {{message}}

---
This message was sent from your portfolio contact form.
Reply directly to this email to respond to {{from_name}}.
```

4. Note down your **Template ID**

### Step 4: Get Public Key
1. Go to "Account" → "General"
2. Copy your **Public Key**

### Step 5: Update Configuration
1. Open `src/services/emailService.ts`
2. Replace the placeholder values:

```typescript
const SERVICE_ID = 'your_service_id_here';
const TEMPLATE_ID = 'your_template_id_here';
const PUBLIC_KEY = 'your_public_key_here';
```

## Option 2: Webhook.site (Alternative)

### Step 1: Create Webhook
1. Go to [https://webhook.site/](https://webhook.site/)
2. Copy your unique webhook URL
3. Open `src/services/emailService.ts`
4. Replace the webhook URL:

```typescript
const webhookUrl = 'https://api.webhook.site/your-webhook-id';
```

### Step 2: Set up Email Forwarding
1. In webhook.site, go to "Settings"
2. Set up email forwarding to your email address
3. Configure the forwarding rules

## Option 3: Custom API (Advanced)

If you have your own email server or API, you can modify the `sendEmailViaAPI` function in `src/services/emailService.ts` to use your custom endpoint.

## Testing

1. Fill out the contact form
2. Click "Send Message"
3. Check your email for the message
4. The form should show "Message Sent Successfully!" without opening any external windows

## Troubleshooting

### If emails are not being sent:
1. Check the browser console for error messages
2. Verify your EmailJS configuration
3. Make sure your email service is properly connected
4. Check if your email provider has any restrictions

### If you see "Email Content Copied!" instead:
- This means the direct email sending failed
- The system automatically falls back to copying the email content
- Users can then paste it into their email client

## Security Notes

- Never expose your EmailJS private keys in client-side code
- Use environment variables for sensitive configuration
- Consider rate limiting to prevent spam
- Validate and sanitize all form inputs

## Free Limits

- EmailJS: 200 emails/month (free tier)
- Webhook.site: Unlimited webhooks, limited email forwarding
- Consider upgrading to paid plans for higher limits

## Support

If you need help setting up any of these services, refer to their respective documentation or contact their support teams.
