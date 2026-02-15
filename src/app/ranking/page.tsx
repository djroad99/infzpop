'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import RankingTable from '@/components/ranking/RankingTable';
import RankingFilters from '@/components/ranking/RankingFilters';
import type { RankingSortField, CategoryFilter } from '@/types/influencer';
import type { SortDirection } from '@/types';
import type { RankingEntry } from '@/types/influencer';

const CATEGORY_OPTIONS: CategoryFilter[] = [
  'all', 'beauty', 'fashion', 'food', 'tech', 'parenting', 'fitness', 'travel', 'lifestyle',
];

function parseCategory(value: string | null): CategoryFilter {
  if (value && CATEGORY_OPTIONS.includes(value as CategoryFilter)) return value as CategoryFilter;
  return 'all';
}

function RankingPageContent() {
  const searchParams = useSearchParams();
  const categoryFromUrl = parseCategory(searchParams.get('category'));

  const [sortField, setSortField] = useState<RankingSortField>('fit_score');
  const [sortDir, setSortDir] = useState<SortDirection>('desc');
  const [category, setCategory] = useState<CategoryFilter>(categoryFromUrl);
  const [rankingData, setRankingData] = useState<RankingEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch('/api/ranking')
      .then((res) => res.ok ? res.json() : [])
      .then((data: RankingEntry[]) => {
        if (!cancelled) setRankingData(Array.isArray(data) ? data : []);
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Influencer Ranking</h1>
        <p className="text-muted-foreground text-sm">
          Browse and filter influencers by key metrics
        </p>
      </div>
      <RankingFilters
        sortField={sortField}
        sortDir={sortDir}
        category={category}
        onSortFieldChange={setSortField}
        onSortDirChange={setSortDir}
        onCategoryChange={setCategory}
      />
      <RankingTable
        data={rankingData}
        loading={loading}
        sortField={sortField}
        sortDir={sortDir}
        category={category}
      />
    </div>
  );
}

export default function RankingPage() {
  return (
    <Suspense fallback={
      <div className="space-y-6">
        <div><h1 className="text-2xl font-bold tracking-tight mb-1">Influencer Ranking</h1></div>
        <div className="py-12 text-center text-muted-foreground">Loading...</div>
      </div>
    }>
      <RankingPageContent />
    </Suspense>
  );
}
