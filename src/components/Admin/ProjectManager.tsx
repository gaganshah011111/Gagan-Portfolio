import { useState } from 'react';
import { useProjects } from '@/hooks/useProfile';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Edit2, Trash2, Loader2, Upload, ExternalLink, Github } from 'lucide-react';

interface ProjectForm {
  title: string;
  description: string;
  demo_link: string;
  github_link: string;
  image_url: string;
  tech_stack: string[];
}

export default function ProjectManager() {
  const { data: projects = [] } = useProjects();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState<ProjectForm>({
    title: '',
    description: '',
    demo_link: '',
    github_link: '',
    image_url: '',
    tech_stack: [],
  });

  const createProject = useMutation({
    mutationFn: async (project: ProjectForm) => {
      const { data, error } = await supabase
        .from('projects')
        .insert(project)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast({ title: 'Success', description: 'Project created successfully!' });
      resetForm();
    },
  });

  const updateProject = useMutation({
    mutationFn: async ({ id, ...project }: ProjectForm & { id: string }) => {
      const { data, error } = await supabase
        .from('projects')
        .update(project)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast({ title: 'Success', description: 'Project updated successfully!' });
      resetForm();
    },
  });

  const deleteProject = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast({ title: 'Success', description: 'Project deleted successfully!' });
    },
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      demo_link: '',
      github_link: '',
      image_url: '',
      tech_stack: [],
    });
    setEditingProject(null);
    setOpen(false);
  };

  const handleEdit = (project: any) => {
    setFormData({
      title: project.title,
      description: project.description || '',
      demo_link: project.demo_link || '',
      github_link: project.github_link || '',
      image_url: project.image_url || '',
      tech_stack: project.tech_stack || [],
    });
    setEditingProject(project.id);
    setOpen(true);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      
      if (!event.target.files || event.target.files.length === 0) {
        return;
      }
      
      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `project-${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(fileName, file);
      
      if (uploadError) {
        throw uploadError;
      }
      
      const { data } = supabase.storage
        .from('project-images')
        .getPublicUrl(fileName);
      
      setFormData({ ...formData, image_url: data.publicUrl });
      
      toast({
        title: 'Success',
        description: 'Image uploaded successfully!',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to upload image',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProject) {
      updateProject.mutate({ id: editingProject, ...formData });
    } else {
      createProject.mutate(formData);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h3 className="text-lg font-semibold">Projects</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingProject(null)} className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl mx-0 sm:mx-0 w-[100vw] sm:w-full h-[100svh] sm:h-auto max-h-[100svh] sm:max-h-[85vh] overflow-y-auto rounded-none sm:rounded-lg p-4 sm:p-6">
            <DialogHeader>
              <DialogTitle>
                {editingProject ? 'Edit Project' : 'Add New Project'}
              </DialogTitle>
              <DialogDescription>
                {editingProject ? 'Update project details' : 'Create a new portfolio project'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="My Awesome Project"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe your project..."
                    rows={3}
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="demo_link">Demo Link</Label>
                    <Input
                      id="demo_link"
                      value={formData.demo_link}
                      onChange={(e) => setFormData({ ...formData, demo_link: e.target.value })}
                      placeholder="https://myproject.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="github_link">GitHub Link</Label>
                    <Input
                      id="github_link"
                      value={formData.github_link}
                      onChange={(e) => setFormData({ ...formData, github_link: e.target.value })}
                      placeholder="https://github.com/username/project"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="tech_stack">Tech Stack (comma-separated)</Label>
                  <Input
                    id="tech_stack"
                    value={formData.tech_stack.join(', ')}
                    onChange={(e) => setFormData({ ...formData, tech_stack: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                    placeholder="React, Node.js, Supabase, MongoDB"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Project Image</Label>
                  <div className="flex gap-4">
                    {formData.image_url && (
                      <div className="w-24 h-24 rounded overflow-hidden border">
                        <img
                          src={formData.image_url}
                          alt="Project"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <Label htmlFor="image-upload" className="cursor-pointer">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={uploading}
                          className="cursor-pointer"
                          asChild
                        >
                          <span>
                            {uploading ? (
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                              <Upload className="w-4 h-4 mr-2" />
                            )}
                            Upload Image
                          </span>
                        </Button>
                      </Label>
                      <input
                        id="image-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="sticky bottom-0 bg-background pt-2 pb-2">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    type="submit"
                    disabled={createProject.isPending || updateProject.isPending}
                    className="w-full sm:w-auto"
                  >
                    {(createProject.isPending || updateProject.isPending) ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        {editingProject ? 'Updating...' : 'Creating...'}
                      </>
                    ) : (
                      editingProject ? 'Update Project' : 'Create Project'
                    )}
                  </Button>
                  <Button type="button" variant="outline" onClick={resetForm} className="w-full sm:w-auto">
                    Cancel
                  </Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          No projects yet. Add your first project!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="hover-raise hover-glow hover-tilt w-full">
              {project.image_url && (
                <div className="aspect-video image-zoom rounded-t-lg overflow-hidden">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="truncate text-base sm:text-lg">{project.title}</span>
                  <div className="flex gap-1 flex-shrink-0">
                    {project.github_link && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => window.open(project.github_link!, '_blank')}
                        className="h-8 w-8 p-0"
                      >
                        <Github className="w-4 h-4" />
                      </Button>
                    )}
                    {project.demo_link && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => window.open(project.demo_link!, '_blank')}
                        className="h-8 w-8 p-0"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <CardDescription className="text-sm mb-4 leading-relaxed">
                  {project.description}
                </CardDescription>
                {Array.isArray((project as any).tech_stack) && (project as any).tech_stack.length > 0 && (
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2">Project Stack:</div>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {(project as any).tech_stack.map((tech: string, idx: number) => (
                        <span key={idx} className="px-2 py-1 text-xs rounded bg-muted">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(project)}
                    className="flex-1 sm:flex-none"
                  >
                    <Edit2 className="w-4 h-4 mr-1 sm:mr-0" />
                    <span className="sm:hidden">Edit</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteProject.mutate(project.id)}
                    disabled={deleteProject.isPending}
                    className="flex-1 sm:flex-none"
                  >
                    <Trash2 className="w-4 h-4 mr-1 sm:mr-0" />
                    <span className="sm:hidden">Delete</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}