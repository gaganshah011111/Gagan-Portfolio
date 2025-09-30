import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, Send } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useContactInfo } from '@/hooks/useProfile';

export default function ContactSection() {
  const { toast } = useToast();
  const { data: contactInfo } = useContactInfo();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [emailError, setEmailError] = useState('');
  const [emailValid, setEmailValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Enhanced email validation function
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Check for disposable/temporary email domains
  const isDisposableEmail = (email: string) => {
    const disposableDomains = [
      '10minutemail.com', 'tempmail.org', 'guerrillamail.com', 'mailinator.com',
      'temp-mail.org', 'throwaway.email', 'getnada.com', 'maildrop.cc',
      'sharklasers.com', 'guerrillamailblock.com', 'pokemail.net', 'spam4.me',
      'bccto.me', 'chacuo.net', 'dispostable.com', 'mailnesia.com',
      'meltmail.com', 'yopmail.com', 'yopmail.net', 'yopmail.org',
      'tempail.com', 'trashmail.com', 'throwaway.email', 'getairmail.com'
    ];
    
    const domain = email.split('@')[1]?.toLowerCase();
    return domain && disposableDomains.includes(domain);
  };

  // Check for obviously fake email patterns
  const isFakeEmail = (email: string) => {
    const fakePatterns = [
      /test@test\.com/i,
      /fake@fake\.com/i,
      /example@example\.com/i,
      /dummy@dummy\.com/i,
      /invalid@invalid\.com/i,
      /noreply@/i,
      /no-reply@/i,
      /admin@/i,
      /support@/i,
      /info@/i
    ];
    
    return fakePatterns.some(pattern => pattern.test(email));
  };

  // Check for valid email providers
  const isValidProvider = (email: string) => {
    const validProviders = [
      'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'aol.com',
      'icloud.com', 'protonmail.com', 'zoho.com', 'yandex.com', 'mail.com',
      'gmx.com', 'web.de', 'tutanota.com', 'fastmail.com', 'hey.com',
      'live.com', 'msn.com', 'comcast.net', 'verizon.net', 'att.net'
    ];
    
    const domain = email.split('@')[1]?.toLowerCase();
    return domain && validProviders.includes(domain);
  };


  // Function to save email
  const saveEmail = (email: string) => {
    localStorage.setItem('saved_email', email);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const email = e.target.value;
    setFormData({ ...formData, email });
    
    // Clear previous validation
    setEmailError('');
    setEmailValid(false);
    
    if (!email) {
      return;
    }
    
    // Basic format validation
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address format');
      return;
    }
    
    // Check for disposable emails
    if (isDisposableEmail(email)) {
      setEmailError('Temporary/disposable email addresses are not allowed. Please use a permanent email address.');
      return;
    }
    
    // Check for fake emails
    if (isFakeEmail(email)) {
      setEmailError('Please enter a real email address that you can receive messages at.');
      return;
    }
    
    // If it's a known valid provider, mark as valid
    if (isValidProvider(email)) {
      setEmailValid(true);
      setEmailError('');
      // Save the email
      saveEmail(email);
      return;
    }
    
    // For other domains, do basic validation
    const domain = email.split('@')[1];
    if (domain && domain.includes('.') && domain.length > 3) {
      setEmailValid(true);
      setEmailError('');
      // Save the email
      saveEmail(email);
    } else {
      setEmailError('Please enter a valid email address from a recognized provider.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Validate email before submission
    if (!formData.email || !validateEmail(formData.email)) {
      setEmailError('Please enter a valid email address format');
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address before sending the message.',
        variant: 'destructive',
      });
      setIsSubmitting(false);
      return;
    }

    // Check for disposable emails
    if (isDisposableEmail(formData.email)) {
      setEmailError('Temporary/disposable email addresses are not allowed.');
      toast({
        title: 'Disposable Email Not Allowed',
        description: 'Please use a permanent email address to send messages.',
        variant: 'destructive',
      });
      setIsSubmitting(false);
      return;
    }

    // Check for fake emails
    if (isFakeEmail(formData.email)) {
      setEmailError('Please enter a real email address.');
      toast({
        title: 'Invalid Email',
        description: 'Please enter a real email address that you can receive messages at.',
        variant: 'destructive',
      });
      setIsSubmitting(false);
      return;
    }

    // REQUIRE VALID EMAIL
    if (!emailValid) {
      toast({
        title: 'Valid Email Required',
        description: 'Please enter a valid email address before sending the message.',
        variant: 'destructive',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      if (!error) {
        toast({
          title: `Thank you, ${formData.name}!`,
          description: `${formData.name} (${formData.email}), I'll contact you soon.`,
        });
        setFormData({ name: '', email: '', message: '' });
        setEmailError('');
        setEmailValid(false);
      } else {
        throw new Error(error.message || 'Failed to send message');
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.message || 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };



  return (
    <section id="contact" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground">
            Let's discuss your next project or collaboration
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground break-words">
                      {contactInfo?.email || 'gaganshah011111@gmail.com'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-muted-foreground break-words">
                      {contactInfo?.phone || '+1 (555) 123-4567'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-muted-foreground break-words">
                      {contactInfo?.location || 'San Francisco, CA'}
                    </p>
                  </div>
                </div>

                {/* Social links */}
                {(contactInfo?.linkedin_url || contactInfo?.github_url || contactInfo?.website_url) && (
                  <div className="pt-2">
                    <p className="font-medium mb-2">Connect</p>
                    <div className="flex flex-wrap items-center gap-3">
                      {contactInfo?.linkedin_url && (
                        <a
                          href={contactInfo.linkedin_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted text-foreground hover:bg-muted/80 transition"
                          aria-label="LinkedIn"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                      )}
                      {contactInfo?.github_url && (
                        <a
                          href={contactInfo.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted text-foreground hover:bg-muted/80 transition"
                          aria-label="GitHub"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                      {contactInfo?.website_url && (
                        <a
                          href={contactInfo.website_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-muted text-foreground hover:bg-muted/80 transition"
                          aria-label="Website"
                        >
                          <Globe className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Send Message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={handleEmailChange}
                      required
                    className={`${emailError ? 'border-red-500 focus:border-red-500' : emailValid ? 'border-green-500 focus:border-green-500' : ''}`}
                    placeholder="Enter your email address"
                  />
                  {emailError && (
                    <p className="text-sm text-red-500">{emailError}</p>
                  )}
                  {emailValid && !emailError && (
                    <p className="text-sm text-green-600">✓ Valid email address</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>
                
                <Button
                  type="submit"
                  className="w-full"
                  disabled={!!emailError || isSubmitting || !emailValid}
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}