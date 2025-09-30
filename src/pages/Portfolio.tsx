import Navbar from '@/components/Portfolio/Navbar';
import HeroSection from '@/components/Portfolio/HeroSection';
import ProjectsSection from '@/components/Portfolio/ProjectsSection';
import AchievementsSection from '@/components/Portfolio/AchievementsSection';
import ExperiencesSection from '@/components/Portfolio/ExperiencesSection';
import SkillsSection from '@/components/Portfolio/SkillsSection';
import ResumeSection from '@/components/Portfolio/ResumeSection';
import ContactSection from '@/components/Portfolio/ContactSection';
import Footer from '@/components/Footer';
import { useEffect } from 'react';
import { useProfile } from '@/hooks/useProfile';

export default function Portfolio() {
  const { data: profile } = useProfile();

  useEffect(() => {
    const fullName = profile?.full_name || 'Portfolio';
    const jobTitle = profile?.job_title ? ` - ${profile.job_title}` : '';
    const bio = (profile?.bio || '').toString().trim();
    const description = bio.length > 0 ? bio.slice(0, 200) : 'Personal portfolio website.';

    // Helper to set or create meta tags
    const upsertMeta = (selector: string, attr: 'content', value: string, createAttrs: Record<string, string>) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        Object.entries(createAttrs).forEach(([k, v]) => el!.setAttribute(k, v));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    document.title = `${fullName}${jobTitle}`;
    upsertMeta('meta[name="description"]', 'content', description, { name: 'description' });
    upsertMeta('meta[property="og:title"]', 'content', `${fullName}${jobTitle}`, { property: 'og:title' });
    upsertMeta('meta[property="og:description"]', 'content', description, { property: 'og:description' });
    upsertMeta('meta[name="twitter:card"]', 'content', 'summary_large_image', { name: 'twitter:card' });
    upsertMeta('meta[name="twitter:title"]', 'content', `${fullName}${jobTitle}`, { name: 'twitter:title' });
    upsertMeta('meta[name="twitter:description"]', 'content', description, { name: 'twitter:description' });
  }, [profile]);
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <div id="home">
          <HeroSection />
        </div>
        <ProjectsSection />
        <AchievementsSection />
        <ExperiencesSection />
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}