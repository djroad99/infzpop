'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import Link from 'next/link';

interface ListDetailProps {
  listName: string;
  influencerIds: string[];
  onRemove?: (username: string) => void;
}

export default function ListDetail({ listName, influencerIds, onRemove }: ListDetailProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{listName}</CardTitle>
      </CardHeader>
      <CardContent>
        {influencerIds.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No influencers in this list yet. Add influencers from their profile pages.
          </p>
        ) : (
          <div className="space-y-2">
            {influencerIds.map((username) => (
              <div key={username} className="flex items-center justify-between py-2 border-b last:border-0">
                <Link href={`/p/${username}`} className="hover:underline">
                  <Badge variant="outline">@{username}</Badge>
                </Link>
                {onRemove && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onRemove(username)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
