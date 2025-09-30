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
import { Plus, Edit2, Trash2, ExternalLink, FileText, Upload, Loader2 } from 'lucide-react';
import { useAchievements } from '@/hooks/useProfile';

interface AchievementForm {
  title: string;
  description: string;
  year: string;
  image_url: string;
  certificate_url: string;
  external_link: string;
}

export default function AchievementManager() {
  const { data: achievements = [] } = useAchievements();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingCertificate, setUploadingCertificate] = useState(false);
  const [formData, setFormData] = useState<AchievementForm>({
    title: '', description: '', year: '', image_url: '', certificate_url: '', external_link: ''
  });

  const createItem = useMutation({
    mutationFn: async (payload: AchievementForm) => {
      const { data, error } = await supabase.from('achievements').insert(payload).select().single();
      if (error) throw error; return data;
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['achievements'] }); toast({ title: 'Created' }); reset(); }
  });

  const updateItem = useMutation({
    mutationFn: async ({ id, ...payload }: AchievementForm & { id: string }) => {
      const { data, error } = await supabase.from('achievements').update(payload).eq('id', id).select().single();
      if (error) throw error; return data;
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['achievements'] }); toast({ title: 'Updated' }); reset(); }
  });

  const deleteItem = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from('achievements').delete().eq('id', id); if (error) throw error; },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['achievements'] }); toast({ title: 'Deleted' }); }
  });

  const reset = () => { setFormData({ title: '', description: '', year: '', image_url: '', certificate_url: '', external_link: '' }); setEditingId(null); setOpen(false); };

  const handleEdit = (a: any) => { setFormData({ title: a.title, description: a.description || '', year: a.year || '', image_url: a.image_url || '', certificate_url: a.certificate_url || '', external_link: a.external_link || '' }); setEditingId(a.id); setOpen(true); };

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); editingId ? updateItem.mutate({ id: editingId, ...formData }) : createItem.mutate(formData); };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploadingImage(true);
      
      if (!event.target.files || event.target.files.length === 0) {
        return;
      }
      
      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `achievement-image-${Date.now()}.${fileExt}`;
      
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
      setUploadingImage(false);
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
      const fileName = `achievement-cert-${Date.now()}.${fileExt}`;
      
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
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h3 className="text-lg font-semibold">Achievements</h3>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingId(null)} className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" /> Add Achievement
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl w-[100vw] sm:w-full h-[100svh] sm:h-auto max-h-[100svh] sm:max-h-[85vh] overflow-y-auto rounded-none sm:rounded-lg p-4 sm:p-6">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Achievement' : 'Add New Achievement'}</DialogTitle>
              <DialogDescription>Provide achievement details</DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label htmlFor="year">Year</Label><Input id="year" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} placeholder="2024" /></div>
                  <div className="space-y-2"><Label htmlFor="external_link">External Link</Label><Input id="external_link" value={formData.external_link} onChange={(e) => setFormData({ ...formData, external_link: e.target.value })} placeholder="https://..." /></div>
                </div>
                
                <div className="space-y-2">
                  <Label>Certificate (PDF/Image)</Label>
                  <div className="flex flex-col sm:flex-row gap-4">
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
                          className="cursor-pointer w-full sm:w-auto"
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

                <div className="space-y-2">
                  <Label>Achievement Image</Label>
                  <div className="flex flex-col sm:flex-row gap-4">
                    {formData.image_url && (
                      <div className="w-24 h-24 rounded overflow-hidden border">
                        <img
                          src={formData.image_url}
                          alt="Achievement"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <Label htmlFor="image-upload" className="cursor-pointer">
                        <Button
                          type="button"
                          variant="outline"
                          disabled={uploadingImage}
                          className="cursor-pointer w-full sm:w-auto"
                          asChild
                        >
                          <span>
                            {uploadingImage ? (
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
                  <Button type="submit" className="w-full sm:w-auto">{editingId ? 'Update' : 'Create'}</Button>
                  <Button type="button" className="w-full sm:w-auto" variant="outline" onClick={reset}>Cancel</Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {achievements.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">No achievements yet. Add your first achievement!</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((a) => (
            <Card key={a.id}>
              {a.image_url && (
                <div className="aspect-video">
                  <img src={a.image_url} alt={a.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
              )}
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="truncate">{a.title}</span>
                  <div className="flex gap-1">
                    {a.certificate_url && (
                      <Button size="sm" variant="ghost" onClick={() => window.open(a.certificate_url!, '_blank')}>
                        <FileText className="w-4 h-4" />
                      </Button>
                    )}
                    {a.external_link && (
                      <Button size="sm" variant="ghost" onClick={() => window.open(a.external_link!, '_blank')}>
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm mb-2" style={{ textAlign: 'justify' }}>{a.description}</CardDescription>
                {a.year && <div className="text-xs text-muted-foreground">{a.year}</div>}
                <div className="mt-4 flex gap-2 flex-wrap">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(a)}><Edit2 className="w-4 h-4" /></Button>
                  <Button size="sm" variant="outline" onClick={() => deleteItem.mutate(a.id)}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}


