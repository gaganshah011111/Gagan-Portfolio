import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useProfile } from '@/hooks/useProfile';
import heroPortrait from '@/assets/hero-portrait.jpg';

export default function HeroSection() {
  // Public homepage uses the latest/only profile
  const { data: profile, isLoading } = useProfile();

  // Show loading state while profile is being fetched
  if (isLoading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 py-20">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left side - Loading skeleton */}
            <div className="space-y-8 max-w-2xl w-full">
              {/* Greeting and Badge skeleton */}
              <div className="space-y-4">
                <div className="w-48 h-6 bg-muted animate-pulse rounded"></div>
                <div className="w-32 h-6 bg-muted animate-pulse rounded"></div>
              </div>

              {/* Name skeleton */}
              <div className="space-y-3">
                <div className="w-80 h-16 bg-muted animate-pulse rounded"></div>
              </div>

              {/* Job title skeleton */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-muted animate-pulse rounded-lg"></div>
                  <div className="w-48 h-8 bg-muted animate-pulse rounded"></div>
                </div>
              </div>
              
              {/* Bio and button skeleton */}
              <div className="space-y-6">
                <div className="w-full space-y-2">
                  <div className="w-full h-4 bg-muted animate-pulse rounded"></div>
                  <div className="w-3/4 h-4 bg-muted animate-pulse rounded"></div>
                </div>
                <div className="w-32 h-12 bg-muted animate-pulse rounded-full"></div>
              </div>
            </div>

            {/* Right side - Loading skeleton */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-muted animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 py-20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8 max-w-2xl w-full">
            {/* Greeting and Badge */}
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                🟡 Available for new opportunities
              </Badge>
              <p className="text-lg md:text-xl text-muted-foreground italic">
                Hey, I'm there
              </p>
            </div>

            {/* Name Section */}
            <div className="space-y-3">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                I AM <br />
                <span className="text-primary">{profile?.full_name?.toUpperCase() || 'DEVELOPER'}</span>
              </h1>
            </div>

            {/* Job Title Section */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-primary text-lg">💻</span>
                </div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-muted-foreground">
                  {profile?.job_title || 'Software Developer'}
                </h2>
              </div>
            </div>
            
            {/* Bio Section */}
            <div className="space-y-6">
              <div className="w-full">
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-justify">
                  {profile?.bio || 'Specialized in Web Design, UX/UI, WebFlow, and Front End Development.'}
                </p>
              </div>
              
              {/* CTA Button */}
              <div className="pt-2">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 py-3 text-base font-medium"
                  onClick={() => {
                    const contactSection = document.getElementById('contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>

          {/* Right side - Profile image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-[24rem] h-[26rem] md:w-[30rem] md:h-[34rem] overflow-hidden">
                {profile?.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt="Profile"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-6xl font-bold text-muted-foreground">
                      {profile?.full_name?.charAt(0) || 'D'}
                    </span>
                  </div>
                )}
              </div>
              {/* Decorative elements removed */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}