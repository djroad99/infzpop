'use client';

import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import type { RankingSortField, CategoryFilter } from '@/types/influencer';
import type { SortDirection } from '@/types';

interface RankingFiltersProps {
  sortField: RankingSortField;
  sortDir: SortDirection;
  category: CategoryFilter;
  onSortFieldChange: (field: RankingSortField) => void;
  onSortDirChange: (dir: SortDirection) => void;
  onCategoryChange: (category: CategoryFilter) => void;
}

const SORT_FIELD_LABELS: Record<RankingSortField, string> = {
  fit_score: 'Fit Score',
  er_by_followers: 'ER%',
  followers: 'Followers',
  growth_rate_30d: 'Growth 30d',
};

const SORT_FIELDS: RankingSortField[] = [
  'fit_score',
  'er_by_followers',
  'followers',
  'growth_rate_30d',
];

const CATEGORIES: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'beauty', label: 'Beauty' },
  { value: 'fashion', label: 'Fashion' },
  { value: 'food', label: 'Food' },
  { value: 'tech', label: 'Tech' },
  { value: 'parenting', label: 'Parenting' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'travel', label: 'Travel' },
  { value: 'lifestyle', label: 'Lifestyle' },
];

export default function RankingFilters({
  sortField,
  sortDir,
  category,
  onSortFieldChange,
  onSortDirChange,
  onCategoryChange,
}: RankingFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Sort field selector */}
      <div className="flex items-center gap-1">
        {SORT_FIELDS.map((field) => (
          <Button
            key={field}
            variant={sortField === field ? 'default' : 'outline'}
            size="sm"
            onClick={() => onSortFieldChange(field)}
          >
            {SORT_FIELD_LABELS[field]}
          </Button>
        ))}
      </div>

      {/* Sort direction toggle */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onSortDirChange(sortDir === 'desc' ? 'asc' : 'desc')}
        className="gap-1"
      >
        <ArrowUpDown className="h-4 w-4" />
        {sortDir === 'desc' ? 'Desc' : 'Asc'}
      </Button>

      {/* Category filter dropdown */}
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value as CategoryFilter)}
        className="h-8 rounded-md border border-input bg-background px-3 text-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
      >
        {CATEGORIES.map((cat) => (
          <option key={cat.value} value={cat.value}>
            {cat.label}
          </option>
        ))}
      </select>
    </div>
  );
}
