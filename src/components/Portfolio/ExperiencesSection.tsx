import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useExperiences } from '@/hooks/useProfile';
import { ExternalLink, FileText, Calendar, Building2 } from 'lucide-react';

export default function ExperiencesSection() {
  const { data: experiences = [] } = useExperiences();

  return (
    <section id="experiences" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
          <p className="text-lg text-muted-foreground">
            My professional journey and career milestones
          </p>
        </div>

        {experiences.length === 0 ? (
          <div className="text-center text-muted-foreground">No experiences yet.</div>
        ) : (
          <div className="space-y-8">
            {experiences.map((exp) => (
              <Card key={exp.id} className="hover-raise hover-glow hover-tilt">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    {exp.company_logo_url && (
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg overflow-hidden border flex-shrink-0">
                        <img
                          src={exp.company_logo_url}
                          alt={exp.company_name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 w-full">
                      <CardTitle className="text-lg sm:text-xl mb-2">{exp.position}</CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <Building2 className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{exp.company_name}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 flex-shrink-0" />
                          <span>
                            {exp.start_date} - {exp.current ? 'Present' : exp.end_date}
                          </span>
                        </div>
                        {exp.current && (
                          <Badge variant="secondary" className="w-fit">
                            Current
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                      {exp.certificate_url && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(exp.certificate_url!, '_blank')}
                          className="w-full sm:w-auto"
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          <span className="hidden sm:inline">View Certificate</span>
                          <span className="sm:hidden">Certificate</span>
                        </Button>
                      )}
                      {exp.external_link && (
                        <Button
                          size="sm"
                          onClick={() => window.open(exp.external_link!, '_blank')}
                          className="w-full sm:w-auto"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          <span className="hidden sm:inline">View Details</span>
                          <span className="sm:hidden">Details</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                {exp.description && (
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
