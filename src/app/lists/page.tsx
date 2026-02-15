'use client';

import ListsGrid from '@/components/lists/ListsGrid';

export default function ListsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Campaign Lists</h1>
        <p className="text-muted-foreground text-sm">
          Save and manage your influencer candidate lists
        </p>
      </div>
      <ListsGrid />
    </div>
  );
}
