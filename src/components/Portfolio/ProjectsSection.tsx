import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useProjects } from '@/hooks/useProfile';
import { ExternalLink, Github } from 'lucide-react';

export default function ProjectsSection() {
  const { data: projects = [] } = useProjects();

  return (
    <section id="projects" className="py-20 px-4 bg-muted/30">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground">
            A collection of projects I've worked on
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No projects to display yet.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="group hover-raise transition-shadow duration-300">
                {project.image_url && (
                  <div className="aspect-video image-zoom rounded-t-lg">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {project.title}
                    <div className="flex gap-2">
                      {project.github_link && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(project.github_link!, '_blank')}
                        >
                          <Github className="w-4 h-4" />
                        </Button>
                      )}
                      {project.demo_link && (
                        <Button
                          size="sm"
                          onClick={() => {
                            const raw = project.demo_link!;
                            const hasProtocol = /^https?:\/\//i.test(raw);
                            const url = hasProtocol ? raw : `https://${raw}`;
                            window.open(url, '_blank', 'noopener,noreferrer');
                          }}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm" style={{ textAlign: 'justify' }}>
                    {project.description}
                  </CardDescription>
                  {Array.isArray((project as any).tech_stack) && (project as any).tech_stack.length > 0 && (
                    <div className="mt-4">
                      <div className="text-sm font-medium mb-2">Project Stack:</div>
                      <div className="flex flex-wrap gap-2">
                        {(project as any).tech_stack.map((tech: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}