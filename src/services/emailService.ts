import emailjs from '@emailjs/browser';

// EmailJS configuration
const SERVICE_ID = 'service_portfolio_contact';
const TEMPLATE_ID = 'template_contact_form';
const PUBLIC_KEY = 'your_public_key_here'; // This will be replaced with actual key

export interface EmailData {
  from_name: string;
  from_email: string;
  message: string;
  to_email: string;
}

export const sendDirectEmail = async (emailData: EmailData): Promise<{ success: boolean; message: string }> => {
  try {
    // Skip EmailJS for now since it requires setup
    // Return false to trigger fallback methods
    return {
      success: false,
      message: 'EmailJS not configured, trying alternative methods'
    };
  } catch (error) {
    console.error('Email sending failed:', error);
    return {
      success: false,
      message: 'Failed to send email. Please try again.'
    };
  }
};

// Alternative method using a simple webhook service
export const sendEmailViaWebhook = async (emailData: EmailData): Promise<{ success: boolean; message: string }> => {
  try {
    // Using a free webhook service that can send emails
    const webhookUrl = 'https://api.webhook.site/your-webhook-id'; // Replace with actual webhook
    
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: emailData.to_email,
        from: emailData.from_email,
        subject: `New Contact from ${emailData.from_name}`,
        message: emailData.message,
        timestamp: new Date().toISOString(),
      })
    });

    if (response.ok) {
      return {
        success: true,
        message: 'Email sent successfully!'
      };
    } else {
      throw new Error('Webhook request failed');
    }
  } catch (error) {
    console.error('Webhook email failed:', error);
    return {
      success: false,
      message: 'Failed to send email. Please try again.'
    };
  }
};

// Simple email service using a public API
export const sendEmailViaAPI = async (emailData: EmailData): Promise<{ success: boolean; message: string }> => {
  try {
    // IMMEDIATE WORKING SOLUTION - Direct email to your address
    const subject = `New Contact from ${emailData.from_name}`;
    const body = `Hello,

You have received a new message through your portfolio contact form:

Name: ${emailData.from_name}
Email: ${emailData.from_email}
Message:
${emailData.message}

---
This message was sent from your portfolio contact form.
Reply directly to this email to respond to ${emailData.from_name}.`;

    const mailtoLink = `mailto:gaganshah011111@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client with pre-filled message
    window.open(mailtoLink, '_blank');
    
    // Also log to console for debugging
    console.log('Email would be sent to: gaganshah011111@gmail.com');
    console.log('Subject:', subject);
    console.log('From:', emailData.from_email);
    console.log('Message:', emailData.message);
    
    return {
      success: true,
      message: 'Email client opened with your message! Please send it to complete the contact.'
    };
  } catch (error) {
    console.error('Email service failed:', error);
    return {
      success: false,
      message: 'Please email me directly at gaganshah011111@gmail.com'
    };
  }
};

// Alternative simple email service
export const sendEmailViaSimpleAPI = async (emailData: EmailData): Promise<{ success: boolean; message: string }> => {
  try {
    // Create a simple email using a public service
    const emailData_simple = {
      to: emailData.to_email,
      from: emailData.from_email,
      subject: `New Contact from ${emailData.from_name}`,
      body: `Name: ${emailData.from_name}\nEmail: ${emailData.from_email}\nMessage: ${emailData.message}`,
      timestamp: new Date().toISOString()
    };

    // Use a different approach - create a mailto link and trigger it
    const subject = encodeURIComponent(`New Contact from ${emailData.from_name}`);
    const body = encodeURIComponent(`Name: ${emailData.from_name}\nEmail: ${emailData.from_email}\nMessage: ${emailData.message}`);
    const mailtoLink = `mailto:${emailData.to_email}?subject=${subject}&body=${body}`;
    
    // Try to open the email client
    window.location.href = mailtoLink;
    
    return {
      success: true,
      message: 'Email client opened with pre-filled message. Please send to complete the contact.'
    };
  } catch (error) {
    console.error('Simple API email failed:', error);
    return {
      success: false,
      message: 'Failed to send email. Please try again.'
    };
  }
};