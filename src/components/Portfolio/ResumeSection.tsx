import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useResumes } from '@/hooks/useProfile';
import { Download, FileText, Eye } from 'lucide-react';
import { useState } from 'react';

export default function ResumeSection() {
  const { data: resumes = [] } = useResumes();
  const latestResume = resumes[0];
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const handleDownload = () => {
    if (latestResume) {
      window.open(latestResume.file_url, '_blank');
    }
  };

  const handleView = () => {
    setIsViewerOpen(true);
  };

  return (
    <section id="resume" className="py-20 px-4">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Resume</h2>
          <p className="text-lg text-muted-foreground">
            Download my latest resume to learn more about my experience
          </p>
        </div>

        <Card className="max-w-md mx-auto">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <FileText className="w-8 h-8 text-primary" />
              </div>
            </div>
            <CardTitle>Latest Resume</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            {latestResume ? (
              <>
                <p className="text-muted-foreground">{latestResume.file_name}</p>
                <p className="text-sm text-muted-foreground">
                  Updated: {new Date(latestResume.uploaded_at).toLocaleDateString()}
                </p>
                <div className="flex gap-2">
                  <Button onClick={handleView} variant="outline" className="flex-1">
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </Button>
                  <Button onClick={handleDownload} className="flex-1">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-muted-foreground">No resume available for download.</p>
            )}
          </CardContent>
        </Card>

        {/* Resume Viewer Modal */}
        <Dialog open={isViewerOpen} onOpenChange={setIsViewerOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] p-0">
            <DialogHeader className="p-6 pb-0">
              <div className="flex items-center justify-between">
                <DialogTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Resume Preview
                </DialogTitle>
                <Button onClick={handleDownload} size="sm" variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </DialogHeader>
            <div className="p-6 pt-4">
              {latestResume && (
                <div className="w-full h-[70vh] border rounded-lg overflow-hidden">
                  <iframe
                    src={`${latestResume.file_url}#toolbar=0&navpanes=0&scrollbar=1`}
                    className="w-full h-full"
                    title="Resume Preview"
                    onError={() => {
                      // Fallback if iframe fails to load
                      console.log('PDF viewer failed, showing download link');
                    }}
                  />
                  <div className="mt-4 flex justify-between items-center">
                    <p className="text-sm text-muted-foreground">
                      {latestResume.file_name}
                    </p>
                    <Button onClick={handleDownload} size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}