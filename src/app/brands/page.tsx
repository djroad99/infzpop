'use client';

import BrandRankingTable from '@/components/brand/BrandRankingTable';
import { useState } from 'react';
import type { BrandSortField } from '@/types/brand';
import type { SortDirection } from '@/types';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';

export default function BrandsPage() {
  const [sortField, setSortField] = useState<BrandSortField>('mentions');
  const [sortDir, setSortDir] = useState<SortDirection>('desc');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Brand Ranking</h1>
        <p className="text-muted-foreground text-sm">
          Discover brands with growing influencer mentions
        </p>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSortField('mentions')}
          className={sortField === 'mentions' ? 'bg-accent' : ''}
        >
          Mentions
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSortField('unique_creators')}
          className={sortField === 'unique_creators' ? 'bg-accent' : ''}
        >
          Creators
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSortField('engagement_weighted')}
          className={sortField === 'engagement_weighted' ? 'bg-accent' : ''}
        >
          Engagement
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setSortField('rising')}
          className={sortField === 'rising' ? 'bg-accent' : ''}
        >
          Rising
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
        >
          <ArrowUpDown className="h-4 w-4" />
        </Button>
      </div>
      <BrandRankingTable sortField={sortField} sortDir={sortDir} />
    </div>
  );
}
