'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useUser } from '@/hooks/useUser';
import { useQuota } from '@/hooks/useQuota';

export default function RightPanel() {
  const { planLevel } = useUser();
  const { quota } = useQuota();

  return (
    <aside className="fixed right-0 top-0 z-30 h-screen w-[280px] border-l bg-background overflow-y-auto">
      <div className="p-4 space-y-4">
        {/* Quota Status */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Quota Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Plan</span>
              <Badge variant={planLevel === 'pro' ? 'default' : 'secondary'}>
                {planLevel.toUpperCase()}
              </Badge>
            </div>
            {quota && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Searches</span>
                  <span>{quota.snapshots.used}/{quota.snapshots.limit === Infinity ? '∞' : quota.snapshots.limit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Detail Unlocks</span>
                  <span>{quota.detailUnlocks.used}/{quota.detailUnlocks.limit}</span>
                </div>
                {planLevel === 'pro' && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">CSV Exports</span>
                      <span>{quota.csvExports.used}/{quota.csvExports.limit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">PDF Exports</span>
                      <span>{quota.pdfExports.used}/{quota.pdfExports.limit}</span>
                    </div>
                  </>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Recent Searches */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Recent Searches</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">No recent searches</p>
          </CardContent>
        </Card>

        {/* Upgrade CTA */}
        {planLevel !== 'pro' && (
          <Card className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950">
            <CardContent className="pt-4">
              <h3 className="font-semibold text-sm mb-1">Unlock Pro</h3>
              <p className="text-xs text-muted-foreground mb-3">
                Get unlimited searches, advanced insights, and export capabilities.
              </p>
              <Button size="sm" className="w-full">
                Upgrade to Pro — $14.99/mo
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </aside>
  );
}
