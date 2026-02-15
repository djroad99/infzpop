'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Trophy, Users, TrendingUp, ArrowRight, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { RankingEntry } from '@/types/influencer';

function formatFollowers(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1)}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(0)}K`;
  }
  return count.toLocaleString();
}

function gradeColor(grade: string): string {
  switch (grade) {
    case 'S':
      return 'bg-yellow-500 text-white hover:bg-yellow-500/80';
    case 'A':
      return 'bg-blue-500 text-white hover:bg-blue-500/80';
    case 'B':
      return 'bg-green-500 text-white hover:bg-green-500/80';
    default:
      return 'bg-gray-500 text-white hover:bg-gray-500/80';
  }
}

function rankBadgeStyle(rank: number): string {
  switch (rank) {
    case 1:
      return 'bg-yellow-400 text-yellow-900';
    case 2:
      return 'bg-gray-300 text-gray-800';
    case 3:
      return 'bg-amber-600 text-white';
    default:
      return 'bg-muted text-muted-foreground';
  }
}

export default function TopRankingSection() {
  const [rankings, setRankings] = useState<RankingEntry[]>([]);

  useEffect(() => {
    fetch('/api/ranking')
      .then((res) => (res.ok ? res.json() : []))
      .then((data: RankingEntry[]) => setRankings(Array.isArray(data) ? data.slice(0, 5) : []));
  }, []);

  return (
    <section className="w-full py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Trophy className="h-6 w-6 text-yellow-500" />
          <h2 className="text-2xl font-bold tracking-tight">Top Influencers</h2>
        </div>
        <Link
          href="/ranking"
          className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          View All Rankings
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {rankings.map((entry) => (
          <Link key={entry.username} href={`/p/${entry.username}`}>
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${rankBadgeStyle(entry.rank)}`}
                  >
                    {entry.rank}
                  </span>
                  <Badge className={gradeColor(entry.fit_grade)}>
                    {entry.fit_grade}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-sm text-center">
                    @{entry.username}
                  </CardTitle>
                  <Badge variant="secondary" className="text-xs capitalize">
                    {entry.category}
                  </Badge>
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-3.5 w-3.5" />
                      Followers
                    </span>
                    <span className="font-semibold">
                      {formatFollowers(entry.followers)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <TrendingUp className="h-3.5 w-3.5" />
                      ER
                    </span>
                    <span className="font-semibold">
                      {entry.er_by_followers.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
