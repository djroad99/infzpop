'use client';

import { MessageCircle, Users, Star, TrendingUp } from 'lucide-react';
import type { BrandEntry, BrandMetrics } from '@/types/brand';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface BrandSnapshotProps {
  brand: BrandEntry;
  metrics: BrandMetrics;
}

export default function BrandSnapshot({ brand, metrics }: BrandSnapshotProps) {
  const kpis = [
    {
      label: 'Mentions 7d',
      value: metrics.mentions_7d.toLocaleString(),
      icon: MessageCircle,
    },
    {
      label: 'Mentions 14d',
      value: metrics.mentions_14d.toLocaleString(),
      icon: MessageCircle,
    },
    {
      label: 'Mentions 30d',
      value: metrics.mentions_30d.toLocaleString(),
      icon: MessageCircle,
    },
    {
      label: 'Unique Creators',
      value: metrics.unique_creators_7d.toLocaleString(),
      icon: Users,
    },
    {
      label: 'Engagement Score',
      value: metrics.engagement_weighted_score_7d.toFixed(1),
      icon: Star,
    },
    {
      label: 'Rising Score',
      value: metrics.rising_score_7d.toFixed(1),
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Brand Header */}
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-full bg-muted flex items-center justify-center text-xl font-bold uppercase text-muted-foreground shrink-0">
          {brand.brand_name.charAt(0)}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{brand.brand_name}</h2>
          <Badge variant="secondary" className="capitalize mt-1">
            {brand.category}
          </Badge>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" />
                  {kpi.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold font-mono">{kpi.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
