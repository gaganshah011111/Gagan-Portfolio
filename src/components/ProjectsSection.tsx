import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// Import project images
import dashboardImage from '@/assets/project-dashboard.jpg';
import ecommerceImage from '@/assets/project-ecommerce.jpg';
import mobileImage from '@/assets/project-mobile.jpg';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: 'Project Management Dashboard',
      description: 'A comprehensive project management tool with real-time collaboration, task tracking, and team analytics. Built with React, Node.js, and PostgreSQL.',
      techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Socket.io'],
      imageUrl: dashboardImage,
      githubLink: 'https://github.com',
      liveLink: 'https://example.com',
      featured: true
    },
    {
      id: 2,
      title: 'E-Commerce Platform',
      description: 'Modern e-commerce solution with advanced filtering, payment integration, and admin dashboard. Features include inventory management and order tracking.',
      techStack: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind CSS'],
      imageUrl: ecommerceImage,
      githubLink: 'https://github.com',
      liveLink: 'https://example.com',
      featured: true
    },
    {
      id: 3,
      title: 'Task Management Mobile App',
      description: 'Cross-platform mobile application for task management with offline support, push notifications, and team collaboration features.',
      techStack: ['React Native', 'Firebase', 'Redux', 'TypeScript'],
      imageUrl: mobileImage,
      githubLink: 'https://github.com',
      liveLink: 'https://example.com',
      featured: false
    }
  ];

  return (
    <section id="projects" className="section-spacing bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-gradient">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and the technologies I've used to solve real-world problems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className={`project-card border-0 overflow-hidden group ${
                project.featured ? 'lg:col-span-2 xl:col-span-2' : ''
              }`}
              
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      asChild
                      className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                    >
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      asChild
                      className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                    >
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed" style={{ textAlign: 'justify' }}>
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" />
              View All Projects on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;