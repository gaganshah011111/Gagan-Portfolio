import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAchievements } from '@/hooks/useProfile';

export default function AchievementsSection() {
  const { data: achievements = [] } = useAchievements();
  // Sort achievements by year ascending (oldest first)
  const sortedAchievements = [...achievements].sort((a, b) => {
    const yearA = a.year ? Number(a.year) : Infinity;
    const yearB = b.year ? Number(b.year) : Infinity;
    return yearA - yearB;
  });

  const openExternalUrl = (rawUrl: string) => {
    try {
      const hasProtocol = /^https?:\/\//i.test(rawUrl);
      const normalized = hasProtocol ? rawUrl : `https://${rawUrl}`;
      window.open(normalized, '_blank', 'noopener,noreferrer');
    } catch (_e) {
      // no-op: if window.open is blocked, we silently ignore
    }
  };

  return (
    <section id="achievements" className="py-20 px-4 bg-background">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Achievements</h2>
        </div>

        {sortedAchievements.length === 0 ? (
          <div className="text-center text-muted-foreground">No achievements yet.</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedAchievements.map((a) => (
              <Card key={a.id} className="hover-raise hover-glow hover-tilt">
                {a.image_url && (
                  <div className="aspect-video image-zoom">
                    <img src={a.image_url} alt={a.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-lg">{a.title}{a.year ? ` • ${a.year}` : ''}</CardTitle>
                </CardHeader>
                <CardContent>
                  {a.description && (
                    <p className="text-sm text-muted-foreground mb-4" style={{ textAlign: 'justify' }}>{a.description}</p>
                  )}
                  <div className="flex gap-2">
                    {a.certificate_url && (
                      <Button size="sm" onClick={() => window.open(a.certificate_url!, '_blank')}>View Certificate</Button>
                    )}
                    {a.external_link && (
                      <Button size="sm" variant="outline" onClick={() => openExternalUrl(a.external_link!)}>Open Link</Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


