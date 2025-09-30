import { useAuditLogs } from '@/hooks/useAuditLogs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2 } from 'lucide-react';

export default function AuditLogsViewer() {
  const { data: auditLogs, isLoading } = useAuditLogs();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Audit Logs</CardTitle>
        <CardDescription>
          Track all data changes in your portfolio
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]">
          <div className="space-y-4">
            {auditLogs?.map((log) => (
              <div key={log.id} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{log.table_name}</Badge>
                    <Badge 
                      variant={
                        log.operation === 'INSERT' ? 'default' :
                        log.operation === 'UPDATE' ? 'secondary' : 'destructive'
                      }
                    >
                      {log.operation}
                    </Badge>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {new Date(log.changed_at).toLocaleString()}
                  </span>
                </div>
                
                {log.changed_by && (
                  <div className="text-sm text-muted-foreground">
                    Changed by: {log.changed_by}
                  </div>
                )}
                
                {log.old_data && (
                  <div className="text-sm">
                    <strong>Old Data:</strong>
                    <pre className="bg-muted p-2 rounded text-xs mt-1 overflow-x-auto">
                      {JSON.stringify(log.old_data, null, 2)}
                    </pre>
                  </div>
                )}
                
                {log.new_data && (
                  <div className="text-sm">
                    <strong>New Data:</strong>
                    <pre className="bg-muted p-2 rounded text-xs mt-1 overflow-x-auto">
                      {JSON.stringify(log.new_data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ))}
            
            {(!auditLogs || auditLogs.length === 0) && (
              <div className="text-center py-8 text-muted-foreground">
                No audit logs found
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}