import { useState } from 'react';
import { useResumes } from '@/hooks/useProfile';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, Download, Trash2, FileText, Loader2 } from 'lucide-react';

export default function ResumeManager() {
  const { data: resumes = [] } = useResumes();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);

  const deleteResume = useMutation({
    mutationFn: async (resume: { id: string; file_url: string }) => {
      // Extract file path from URL
      const urlParts = resume.file_url.split('/');
      const fileName = urlParts[urlParts.length - 1];
      
      // Delete from storage
      const { error: storageError } = await supabase.storage
        .from('resumes')
        .remove([fileName]);
      
      if (storageError) throw storageError;
      
      // Delete from database
      const { error: dbError } = await supabase
        .from('resumes')
        .delete()
        .eq('id', resume.id);
      
      if (dbError) throw dbError;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      toast({ title: 'Success', description: 'Resume deleted successfully!' });
    },
  });

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      
      if (!event.target.files || event.target.files.length === 0) {
        return;
      }
      
      const file = event.target.files[0];
      
      // Validate file type
      if (file.type !== 'application/pdf') {
        toast({
          title: 'Error',
          description: 'Please upload a PDF file.',
          variant: 'destructive',
        });
        return;
      }
      
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: 'Error',
          description: 'File size must be less than 5MB.',
          variant: 'destructive',
        });
        return;
      }
      
      const fileName = `resume-${Date.now()}.pdf`;
      
      // Upload to storage
      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(fileName, file);
      
      if (uploadError) {
        throw uploadError;
      }
      
      // Get public URL
      const { data } = supabase.storage
        .from('resumes')
        .getPublicUrl(fileName);
      
      // Save to database
      const { error: dbError } = await supabase
        .from('resumes')
        .insert({
          file_name: file.name,
          file_url: data.publicUrl,
        });
      
      if (dbError) {
        throw dbError;
      }
      
      queryClient.invalidateQueries({ queryKey: ['resumes'] });
      
      toast({
        title: 'Success',
        description: 'Resume uploaded successfully!',
      });
      
      // Reset file input
      event.target.value = '';
      
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Failed to upload resume',
        variant: 'destructive',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = (resume: any) => {
    window.open(resume.file_url, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Resume Files</h3>
        <div>
          <label htmlFor="resume-upload" className="cursor-pointer">
            <Button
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
                Upload Resume
              </span>
            </Button>
          </label>
          <input
            id="resume-upload"
            type="file"
            accept=".pdf"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>

      <div className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
        <p><strong>Requirements:</strong></p>
        <ul className="list-disc list-inside space-y-1">
          <li>File format: PDF only</li>
          <li>Maximum file size: 5MB</li>
          <li>The most recent resume will be shown on your portfolio</li>
        </ul>
      </div>

      {resumes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="w-12 h-12 text-muted-foreground mb-4" />
            <h4 className="text-lg font-semibold mb-2">No resume uploaded</h4>
            <p className="text-muted-foreground text-center mb-4">
              Upload your first resume to make it available for download on your portfolio.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {resumes.map((resume, index) => (
            <Card key={resume.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-primary" />
                    <div>
                      <CardTitle className="text-base">{resume.file_name}</CardTitle>
                      <CardDescription>
                        Uploaded: {new Date(resume.uploaded_at).toLocaleDateString()}
                        {index === 0 && (
                          <span className="ml-2 text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                            Latest
                          </span>
                        )}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(resume)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteResume.mutate(resume)}
                      disabled={deleteResume.isPending}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}