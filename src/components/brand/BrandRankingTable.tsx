'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, TrendingUp, Users, MessageCircle, Star } from 'lucide-react';
import { getMockBrandRanking } from '@/lib/brand/extraction';
import type { BrandSortField } from '@/types/brand';
import type { SortDirection } from '@/types';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface BrandRankingTableProps {
  sortField: BrandSortField;
  sortDir: SortDirection;
}

const SORT_FIELD_MAP: Record<BrandSortField, string> = {
  mentions: 'mentions_7d',
  unique_creators: 'unique_creators_7d',
  engagement_weighted: 'engagement_weighted_score_7d',
  rising: 'rising_score_7d',
};

export default function BrandRankingTable({ sortField, sortDir }: BrandRankingTableProps) {
  const data = useMemo(() => {
    const ranking = getMockBrandRanking();
    const key = SORT_FIELD_MAP[sortField] as keyof (typeof ranking)[0];

    const sorted = [...ranking].sort((a, b) => {
      const aVal = a[key] as number;
      const bVal = b[key] as number;
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
    });

    return sorted.map((entry, index) => ({ ...entry, rank: index + 1 }));
  }, [sortField, sortDir]);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[60px]">Rank</TableHead>
          <TableHead>Brand</TableHead>
          <TableHead className="w-[100px]">Category</TableHead>
          <TableHead className="text-right">
            <span className="inline-flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" />
              Mentions 7d
            </span>
          </TableHead>
          <TableHead className="text-right">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              Unique Creators
            </span>
          </TableHead>
          <TableHead className="text-right">
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" />
              Engagement Score
            </span>
          </TableHead>
          <TableHead className="text-right">
            <span className="inline-flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5" />
              Rising Score
            </span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((entry) => (
          <TableRow key={entry.brand_id}>
            <TableCell className="font-medium text-muted-foreground">
              {entry.rank}
            </TableCell>
            <TableCell>
              <Link
                href={`/b/${entry.brand_id}`}
                className="flex items-center gap-3 group"
              >
                <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold uppercase text-muted-foreground shrink-0">
                  {entry.brand_name.charAt(0)}
                </div>
                <span className="font-medium group-hover:underline inline-flex items-center gap-1">
                  {entry.brand_name}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </Link>
            </TableCell>
            <TableCell>
              <Badge variant="secondary" className="capitalize">
                {entry.category}
              </Badge>
            </TableCell>
            <TableCell className="text-right font-mono">
              {entry.mentions_7d.toLocaleString()}
            </TableCell>
            <TableCell className="text-right font-mono">
              {entry.unique_creators_7d.toLocaleString()}
            </TableCell>
            <TableCell className="text-right font-mono">
              {entry.engagement_weighted_score_7d.toFixed(1)}
            </TableCell>
            <TableCell className="text-right font-mono">
              {entry.rising_score_7d.toFixed(1)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
