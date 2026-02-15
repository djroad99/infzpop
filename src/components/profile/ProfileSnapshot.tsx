'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, TrendingUp, Users, Percent, Star } from 'lucide-react';
import type { InfluencerProfile, InfluencerMetrics } from '@/types/influencer';

interface ProfileSnapshotProps {
  profile: InfluencerProfile;
  metrics: InfluencerMetrics;
}

function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return num.toLocaleString();
}

function gradeColor(grade: string): string {
  switch (grade) {
    case 'S':
      return 'bg-purple-500 text-white';
    case 'A':
      return 'bg-green-500 text-white';
    case 'B':
      return 'bg-yellow-500 text-white';
    case 'C':
      return 'bg-gray-500 text-white';
    default:
      return 'bg-gray-400 text-white';
  }
}

export default function ProfileSnapshot({ profile, metrics }: ProfileSnapshotProps) {
  const avatarUrl = profile.cached_pic_url || profile.profile_pic_url;

  return (
    <Card>
      <CardContent className="p-6">
        {/* Profile Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-muted">
            <Image
              src={avatarUrl}
              alt={profile.full_name}
              fill
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold truncate">{profile.full_name}</h2>
              {profile.is_verified && (
                <CheckCircle className="h-4 w-4 shrink-0 text-blue-500" />
              )}
            </div>
            <p className="text-sm text-muted-foreground truncate">@{profile.username}</p>
            <Badge variant="secondary" className="mt-1 capitalize">
              {profile.category}
            </Badge>
          </div>
        </div>

        {/* Bio */}
        {profile.bio && (
          <p className="text-sm text-muted-foreground mb-6 line-clamp-3">
            {profile.bio}
          </p>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-3">
          {/* Followers */}
          <Card className="border bg-muted/40">
            <CardContent className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Followers</span>
              </div>
              <p className="text-xl font-bold">{formatNumber(profile.followers)}</p>
            </CardContent>
          </Card>

          {/* Engagement Rate */}
          <Card className="border bg-muted/40">
            <CardContent className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <Percent className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">ER%</span>
              </div>
              <p className="text-xl font-bold">
                {(metrics.er_by_followers * 100).toFixed(2)}%
              </p>
            </CardContent>
          </Card>

          {/* Fit Score */}
          <Card className="border bg-muted/40">
            <CardContent className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <Star className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Fit Score</span>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xl font-bold">{metrics.fit_score}</p>
                <Badge className={gradeColor(metrics.fit_grade)}>
                  {metrics.fit_grade}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Growth 30d */}
          <Card className="border bg-muted/40">
            <CardContent className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Growth 30d</span>
              </div>
              <p className="text-xl font-bold">
                {metrics.growth_rate_30d >= 0 ? '+' : ''}
                {(metrics.growth_rate_30d * 100).toFixed(1)}%
              </p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}
