import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Edit2, Trash2, ExternalLink, FileText, Upload, Loader2, Building2 } from 'lucide-react';
import { useExperiences } from '@/hooks/useProfile';

interface ExperienceForm {
  company_name: string;
  position: string;
  description: string;
  start_date: string;
  end_date: string;
  current: boolean;
  company_logo_url: string;
  certificate_url: string;
  external_link: string;
}

export default function ExperienceManager() {
  const { data: experiences = [] } = useExperiences();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingCertificate, setUploadingCertificate] = useState(false);
  const [formData, setFormData] = useState<ExperienceForm>({
    company_name: '', position: '', description: '', start_date: '', end_date: '', current: false,
    company_logo_url: '', certificate_url: '', external_link: ''
  });

  const createItem = useMutation({
    mutationFn: async (payload: ExperienceForm) => {
      const { data, error } = await supabase.from('experiences').insert(payload).select().single();
      if (error) throw error; return data;
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['experiences'] }); toast({ title: 'Created' }); reset(); }
  });

  const updateItem = useMutation({
    mutationFn: async ({ id, ...payload }: ExperienceForm & { id: string }) => {
      const { data, error } = await supabase.from('experiences').update(payload).eq('id', id).select().single();
      if (error) throw error; return data;
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['experiences'] }); toast({ title: 'Updated' }); reset(); }
  });

  const deleteItem = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from('experiences').delete().eq('id', id); if (error) throw error; },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['experiences'] }); toast({ title: 'Deleted' }); }
  });

  const reset = () => { setFormData({ company_name: '', position: '', description: '', start_date: '', end_date: '', current: false, company_logo_url: '', certificate_url: '', external_link: '' }); setEditingId(null); setOpen(false); };

  const handleEdit = (exp: any) => { setFormData({ company_name: exp.company_name, position: exp.position, description: exp.description || '', start_date: exp.start_date || '', end_date: exp.end_date || '', current: exp.current || false, company_logo_url: exp.company_logo_url || '', certificate_url: exp.certificate_url || '', external_link: exp.external_link || '' }); setEditingId(exp.id); setOpen(true); };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); editingId ? updateItem.mutate({ id: editingId, ...formData }) : createItem.mutate(formData); };

  const handleLogoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploadingLogo(true);
      
      if (!event.target.files || event.target.files.length === 0) {
        return;
      }
      
      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `experience-logo-${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(fileName, file);
      
      if (uploadError) {
        throw uploadError;
      }
      
      const { data } = supabase.storage
        .from('project-images')
        .getPublicUrl(fileName);
      
      setFormData({ ...formData, company_logo_url: data.publicUrl });
      
      toast({
        title: 'Success',
        description: 'Company logo uploaded successfully!',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to upload logo',
        variant: 'destructive',
      });
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleCertificateUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploadingCertificate(true);
      
      if (!event.target.files || event.target.files.length === 0) {
        return;
      }
      
      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `experience-cert-${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(fileName, file);
      
      if (uploadError) {
        throw uploadError;
      }
      
      const { data } = supabase.storage
        .from('project-images')
        .getPublicUrl(fileName);
      
      setFormData({ ...formData, certificate_url: data.publicUrl });
      
      toast({
        title: 'Success',
        description: 'Certificate uploaded successfully!',
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to upload certificate',
        variant: 'destructive',
      });
    } finally {
      setUploadingCertificate(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Experiences</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingId(null)}>
              <Plus className="w-4 h-4 mr-2" /> Add Experience
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl w-[100vw] sm:w-full h-[100svh] sm:h-auto max-h-[100svh] sm:max-h-[85vh] overflow-y-auto rounded-none sm:rounded-lg p-4 sm:p-6">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Experience' : 'Add New Experience'}</DialogTitle>
              <DialogDescription>Provide experience details</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company_name">Company Name</Label>
                    <Input id="company_name" value={formData.company_name} onChange={(e) => setFormData({ ...formData, company_name: e.target.value })} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="position">Position</Label>
                    <Input id="position" value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} required />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                </div>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="start_date">Start Date</Label>
                    <Input id="start_date" type="month" value={formData.start_date} onChange={(e) => setFormData({ ...formData, start_date: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="end_date">End Date</Label>
                    <Input id="end_date" type="month" value={formData.end_date} onChange={(e) => setFormData({ ...formData, end_date: e.target.value })} disabled={formData.current} />
                  </div>
                  <div className="space-y-2 flex items-center">
                    <Checkbox id="current" checked={formData.current} onCheckedChange={(checked) => setFormData({ ...formData, current: checked as boolean })} />
                    <Label htmlFor="current" className="ml-2">Currently working here</Label>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="external_link">External Link</Label>
                  <Input id="external_link" value={formData.external_link} onChange={(e) => setFormData({ ...formData, external_link: e.target.value })} placeholder="https://..." />
                </div>
                
                <div className="space-y-2">
                  <Label>Company Logo</Label>
                  <div className="flex gap-4">
                    {formData.company_logo_url && (
                      <div className="w-24 h-24 rounded overflow-hidden border">
                        <img
                          src={formData.company_logo_url}
                          alt="Company Logo"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <Label htmlFor="logo-upload" className="cursor-pointer">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={uploadingLogo}
                          className="cursor-pointer"
                          asChild
                        >
                          <span>
                            {uploadingLogo ? (
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                              <Upload className="w-4 h-4 mr-2" />
                            )}
                            Upload Logo
                          </span>
                        </Button>
                      </Label>
                      <input
                        id="logo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Certificate (PDF/Image)</Label>
                  <div className="flex gap-4">
                    {formData.certificate_url && (
                      <div className="w-24 h-24 rounded overflow-hidden border">
                        <img
                          src={formData.certificate_url}
                          alt="Certificate"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <Label htmlFor="certificate-upload" className="cursor-pointer">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={uploadingCertificate}
                          className="cursor-pointer"
                          asChild
                        >
                          <span>
                            {uploadingCertificate ? (
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                              <Upload className="w-4 h-4 mr-2" />
                            )}
                            Upload Certificate
                          </span>
                        </Button>
                      </Label>
                      <input
                        id="certificate-upload"
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={handleCertificateUpload}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="sticky bottom-0 bg-background pt-2 pb-2">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button type="submit" className="w-full sm:w-auto">{editingId ? 'Update' : 'Create'}</Button>
                  <Button type="button" className="w-full sm:w-auto" variant="outline" onClick={reset}>Cancel</Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {experiences.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">No experiences yet. Add your first experience!</div>
      ) : (
        <div className="space-y-6">
          {experiences.map((exp) => (
            <Card key={exp.id} className="hover-raise hover-glow hover-tilt">
              <CardHeader>
                <div className="flex items-start gap-4">
                  {exp.company_logo_url && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden border">
                      <img
                        src={exp.company_logo_url}
                        alt={exp.company_name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <CardTitle className="text-lg">{exp.position}</CardTitle>
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.company_name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {exp.start_date} - {exp.current ? 'Present' : exp.end_date}
                      {exp.current && (
                        <span className="ml-2 px-2 py-1 text-xs rounded bg-green-100 text-green-800">Current</span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {exp.certificate_url && (
                      <Button size="sm" variant="ghost" onClick={() => window.open(exp.certificate_url!, '_blank')}>
                        <FileText className="w-4 h-4" />
                      </Button>
                    )}
                    {exp.external_link && (
                      <Button size="sm" variant="ghost" onClick={() => window.open(exp.external_link!, '_blank')}>
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-4" style={{ textAlign: 'justify' }}>{exp.description}</CardDescription>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(exp)}><Edit2 className="w-4 h-4" /></Button>
                  <Button size="sm" variant="outline" onClick={() => deleteItem.mutate(exp.id)}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
