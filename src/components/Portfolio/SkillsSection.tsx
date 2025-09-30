import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSkills } from '@/hooks/useProfile';

export default function SkillsSection() {
  const { data: skills = [] } = useSkills();

  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  // Separate technical and soft skills
  const technicalSkills = Object.entries(groupedSkills).filter(([category]) => category !== 'Soft Skills');
  const softSkills = groupedSkills['Soft Skills'] || [];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert': return 'bg-green-500';
      case 'Advanced': return 'bg-blue-500';
      case 'Intermediate': return 'bg-yellow-500';
      case 'Beginner': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
          <p className="text-lg text-muted-foreground">
            Technologies I work with and my proficiency levels
          </p>
        </div>

        {skills.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No skills to display yet.</p>
          </div>
        ) : (
          <>
            {/* Technical Skills */}
            {technicalSkills.length > 0 && (
              <div className="mb-12">
                <h3 className="text-2xl font-semibold mb-6 text-center">Technical Skills</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {technicalSkills.map(([category, categorySkills]) => (
                    <Card key={category} className="hover-raise hover-glow hover-tilt">
                      <CardHeader>
                        <CardTitle className="text-xl">{category}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {categorySkills.map((skill) => (
                            <div key={skill.id} className="flex items-center gap-2">
                              <Badge variant="secondary" className="text-sm">
                                {skill.name}
                              </Badge>
                              <div className={`w-2 h-2 rounded-full ${getLevelColor(skill.level)}`} 
                                   title={skill.level} />
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Soft Skills */}
            {softSkills.length > 0 && (
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-center">Soft Skills</h3>
                <Card className="hover-raise hover-glow hover-tilt">
                  <CardHeader>
                    <CardTitle className="text-xl">Personal & Professional Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {softSkills.map((skill) => (
                        <div key={skill.id} className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-sm">
                            {skill.name}
                          </Badge>
                          <div className={`w-2 h-2 rounded-full ${getLevelColor(skill.level)}`} 
                               title={skill.level} />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </>
        )}

        <div className="mt-8 flex flex-wrap gap-2 justify-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            Beginner
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            Intermediate
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            Advanced
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            Expert
          </div>
        </div>
      </div>
    </section>
  );
}