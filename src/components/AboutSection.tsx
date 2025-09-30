import { Calendar, MapPin, Coffee, Code2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const AboutSection = () => {
  const stats = [
    { icon: Code2, label: 'Years Experience', value: '5+' },
    { icon: Coffee, label: 'Projects Completed', value: '50+' },
    { icon: Calendar, label: 'Happy Clients', value: '25+' },
    { icon: MapPin, label: 'Based In', value: 'San Francisco' },
  ];

  return (
    <section id="about" className="section-spacing bg-gradient-subtle">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-gradient">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8 animate-shimmer"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-foreground mb-6">
              Crafting Digital Experiences
            </h3>
            
            <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate full-stack developer with over 5 years of experience building 
                scalable web applications. My journey started with a curiosity about how websites 
                work, and it has evolved into a deep love for creating solutions that make a difference.
              </p>
              
              <p>
                I specialize in modern JavaScript frameworks, particularly React and Node.js, 
                and I'm always excited to learn new technologies. When I'm not coding, you can 
                find me exploring the latest design trends or contributing to open-source projects.
              </p>
              
              <p>
                My approach combines technical expertise with creative problem-solving, ensuring 
                that every project not only functions flawlessly but also delivers an exceptional 
                user experience.
              </p>
            </div>

            {/* Social Links */}
            <div className="mt-6 sm:mt-8 flex flex-wrap gap-4 sm:gap-6">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-sm sm:text-base"
              >
                GitHub →
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-sm sm:text-base"
              >
                LinkedIn →
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium text-sm sm:text-base"
              >
                Twitter →
              </a>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="order-1 lg:order-2 grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-4 sm:p-6 hover:shadow-lg transition-all duration-300 bg-white border border-border/50">
                <CardContent className="p-0">
                  <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-full mb-3 sm:mb-4">
                    <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h4 className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary mb-1 sm:mb-2">
                    {stat.value}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;