import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogOut, User, FolderOpen, Award, FileText, History, Contact, Trophy, Briefcase } from 'lucide-react';
import ProfileManager from '@/components/Admin/ProfileManager';
import ProjectManager from '@/components/Admin/ProjectManager';
import SkillManager from '@/components/Admin/SkillManager';
import ResumeManager from '@/components/Admin/ResumeManager';
import ContactInfoManager from '@/components/Admin/ContactInfoManager';
import AuditLogsViewer from '@/components/Admin/AuditLogsViewer';
import AchievementManager from '@/components/Admin/AchievementManager';
import ExperienceManager from '@/components/Admin/ExperienceManager';

export default function AdminDashboard() {
  const { user, signOut } = useAuth();

  // Expire session if user presses the browser back button while on admin
  useEffect(() => {
    // Push a new history entry so back triggers popstate
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      // Clear session and redirect
      signOut();
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [signOut]);

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <h1 className="text-xl sm:text-2xl font-bold text-primary">Admin Dashboard</h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">{user.user_id}</p>
              <Button variant="outline" size="sm" onClick={signOut} className="text-xs sm:text-sm">
                <LogOut className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Sign Out</span>
                <span className="sm:hidden">Out</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Portfolio Management</h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Manage your portfolio content and settings
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6 sm:space-y-8">
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-4 lg:grid-cols-9 h-auto">
            <TabsTrigger value="profile" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <User className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Profile</span>
              <span className="sm:hidden">Pro</span>
            </TabsTrigger>
            <TabsTrigger value="projects" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <FolderOpen className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Projects</span>
              <span className="sm:hidden">Proj</span>
            </TabsTrigger>
            <TabsTrigger value="skills" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Award className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Skills</span>
              <span className="sm:hidden">Skill</span>
            </TabsTrigger>
            <TabsTrigger value="resume" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Resume</span>
              <span className="sm:hidden">Res</span>
            </TabsTrigger>
            <TabsTrigger value="achievements" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Trophy className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Achievements</span>
              <span className="sm:hidden">Ach</span>
            </TabsTrigger>
            <TabsTrigger value="experiences" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Experiences</span>
              <span className="sm:hidden">Exp</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Contact className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Contact</span>
              <span className="sm:hidden">Con</span>
            </TabsTrigger>
            <TabsTrigger value="audit" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <History className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Audit Logs</span>
              <span className="sm:hidden">Audit</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your personal information and avatar
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProfileManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <Card>
              <CardHeader>
                <CardTitle>Project Management</CardTitle>
                <CardDescription>
                  Add, edit, and organize your portfolio projects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProjectManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills">
            <Card>
              <CardHeader>
                <CardTitle>Skills Management</CardTitle>
                <CardDescription>
                  Manage your technical skills and proficiency levels
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SkillManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resume">
            <Card>
              <CardHeader>
                <CardTitle>Resume Management</CardTitle>
                <CardDescription>
                  Upload and manage your resume files
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResumeManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements">
            <Card>
              <CardHeader>
                <CardTitle>Achievements Management</CardTitle>
                <CardDescription>
                  Add, edit, and organize your achievements
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AchievementManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="experiences">
            <Card>
              <CardHeader>
                <CardTitle>Experience Management</CardTitle>
                <CardDescription>
                  Add, edit, and organize your work experiences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ExperienceManager />
              </CardContent>
            </Card>
          </TabsContent>


          <TabsContent value="contact">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>
                  Manage your contact details and social media links
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ContactInfoManager />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="audit">
            <AuditLogsViewer />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}