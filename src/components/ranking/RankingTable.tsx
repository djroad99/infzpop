'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import type { RankingSortField, CategoryFilter, RankingEntry } from '@/types/influencer';
import type { SortDirection } from '@/types';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface RankingTableProps {
  data: RankingEntry[];
  loading?: boolean;
  sortField: RankingSortField;
  sortDir: SortDirection;
  category: CategoryFilter;
}

function formatFollowers(n: number): string {
  if (n >= 1_000_000) {
    return `${(n / 1_000_000).toFixed(1)}M`;
  }
  if (n >= 1_000) {
    return `${(n / 1_000).toFixed(1)}K`;
  }
  return n.toLocaleString();
}

function formatPercent(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

const GRADE_COLORS: Record<string, string> = {
  S: 'bg-purple-500/15 text-purple-700 border-purple-300',
  A: 'bg-blue-500/15 text-blue-700 border-blue-300',
  B: 'bg-green-500/15 text-green-700 border-green-300',
  C: 'bg-gray-500/15 text-gray-700 border-gray-300',
};

export default function RankingTable({ data: rawData, loading, sortField, sortDir, category }: RankingTableProps) {
  const data = useMemo(() => {
    let entries = [...(rawData || [])];
    if (category !== 'all') {
      entries = entries.filter((e) => e.category === category);
    }
    entries.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (sortDir === 'desc') return (bVal as number) - (aVal as number);
      return (aVal as number) - (bVal as number);
    });
    return entries.map((entry, index) => ({ ...entry, rank: index + 1 }));
  }, [rawData, sortField, sortDir, category]);

  if (loading) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        Loading ranking...
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        No influencers found for this category.
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">Rank</TableHead>
          <TableHead>Profile</TableHead>
          <TableHead>Category</TableHead>
          <TableHead className="text-right">Followers</TableHead>
          <TableHead className="text-right">ER%</TableHead>
          <TableHead className="text-right">Fit Score</TableHead>
          <TableHead className="text-right">Growth 30d</TableHead>
          <TableHead>Risk Flags</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((entry) => (
          <TableRow key={entry.username} className="cursor-pointer">
            <TableCell className="font-medium text-muted-foreground">
              {entry.rank}
            </TableCell>
            <TableCell>
              <Link
                href={`/p/${entry.username}`}
                className="flex items-center gap-3 hover:underline"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={entry.profile_pic_url} alt={entry.full_name} />
                  <AvatarFallback>
                    {entry.full_name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium leading-tight">
                    {entry.full_name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    @{entry.username}
                  </span>
                </div>
              </Link>
            </TableCell>
            <TableCell>
              <Badge variant="secondary" className="capitalize">
                {entry.category}
              </Badge>
            </TableCell>
            <TableCell className="text-right font-medium">
              {formatFollowers(entry.followers)}
            </TableCell>
            <TableCell className="text-right">
              {entry.er_by_followers.toFixed(2)}%
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                <span className="font-medium">
                  {(entry.fit_score * 100).toFixed(0)}
                </span>
                <Badge
                  variant="outline"
                  className={GRADE_COLORS[entry.fit_grade] ?? ''}
                >
                  {entry.fit_grade}
                </Badge>
              </div>
            </TableCell>
            <TableCell className="text-right">
              <span
                className={
                  entry.growth_rate_30d > 0
                    ? 'text-green-600'
                    : entry.growth_rate_30d < 0
                      ? 'text-red-600'
                      : ''
                }
              >
                {entry.growth_rate_30d > 0 ? '+' : ''}
                {formatPercent(entry.growth_rate_30d)}
              </span>
            </TableCell>
            <TableCell>
              {entry.risk_flags.length === 0 ? (
                <span className="text-xs text-muted-foreground">--</span>
              ) : (
                <div className="flex flex-wrap gap-1">
                  {entry.risk_flags.map((flag) => (
                    <Badge key={flag} variant="destructive" className="text-[10px]">
                      {flag.replace(/_/g, ' ')}
                    </Badge>
                  ))}
                </div>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
