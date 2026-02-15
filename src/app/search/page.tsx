'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (query.trim()) {
      const handle = query.replace('@', '').trim();
      router.push(`/p/${handle}`);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Search</h1>
        <p className="text-muted-foreground text-sm">
          Analyze a single influencer by username or URL
        </p>
      </div>

      <div className="flex gap-2 max-w-lg">
        <Input
          placeholder="@username or Instagram URL"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <Button onClick={handleSearch}>
          <Search className="h-4 w-4 mr-2" />
          Analyze
        </Button>
      </div>

      <div className="py-12 text-center text-muted-foreground text-sm">
        Enter an Instagram handle to view their analytics
      </div>
    </div>
  );
}
