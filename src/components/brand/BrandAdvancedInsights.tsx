'use client';

import {
  BarChart3,
  Users,
  Megaphone,
  TrendingUp,
  FileText,
  Target,
  Swords,
} from 'lucide-react';
import type { BrandEntry, BrandMetrics } from '@/types/brand';
import BlurOverlay from '@/components/paywall/BlurOverlay';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface BrandAdvancedInsightsProps {
  brand: BrandEntry;
  metrics: BrandMetrics;
  unlocked: boolean;
}

const MOCK_INSIGHTS = {
  weightedBrandScore: 87.4,
  creatorMix: { micro: 42, mid: 35, macro: 18, mega: 5 },
  sponsoredDensity: 28.5,
  trendDirection: 'upward' as const,
  trendDelta: 12.3,
  topPostsCount: 24,
  categoryBenchmark: { category: 'beauty', avgScore: 72.1, brandScore: 87.4 },
  competitiveSet: [
    { name: 'Competitor A', score: 81.2 },
    { name: 'Competitor B', score: 76.8 },
    { name: 'Competitor C', score: 69.3 },
  ],
};

function InsightCards({ brand }: { brand: BrandEntry }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {/* Weighted Brand Score */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-primary" />
            Weighted Brand Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold font-mono">
            {MOCK_INSIGHTS.weightedBrandScore}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Composite score based on reach, engagement, and growth
          </p>
        </CardContent>
      </Card>

      {/* Creator Mix */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Users className="h-4 w-4 text-primary" />
            Creator Mix
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {Object.entries(MOCK_INSIGHTS.creatorMix).map(([tier, pct]) => (
            <div key={tier} className="flex items-center justify-between text-sm">
              <span className="capitalize text-muted-foreground">{tier}</span>
              <span className="font-mono font-medium">{pct}%</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Sponsored Density */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-primary" />
            Sponsored Density
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold font-mono">
            {MOCK_INSIGHTS.sponsoredDensity}%
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Percentage of mentions that are sponsored content
          </p>
        </CardContent>
      </Card>

      {/* Trend Panel */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            Trend Panel
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <Badge
              variant={MOCK_INSIGHTS.trendDirection === 'upward' ? 'default' : 'destructive'}
            >
              {MOCK_INSIGHTS.trendDirection === 'upward' ? 'Trending Up' : 'Trending Down'}
            </Badge>
          </div>
          <p className="text-2xl font-bold font-mono mt-2">
            +{MOCK_INSIGHTS.trendDelta}%
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Week-over-week change in brand visibility
          </p>
        </CardContent>
      </Card>

      {/* Top Posts Grid */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary" />
            Top Posts Grid
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold font-mono">
            {MOCK_INSIGHTS.topPostsCount}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            High-performing posts mentioning {brand.brand_name} this week
          </p>
          <div className="grid grid-cols-3 gap-1.5 mt-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-muted rounded-sm flex items-center justify-center"
              >
                <FileText className="h-3 w-3 text-muted-foreground" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Category Benchmark */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Target className="h-4 w-4 text-primary" />
            Category Benchmark
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Badge variant="secondary" className="capitalize">
            {MOCK_INSIGHTS.categoryBenchmark.category}
          </Badge>
          <div className="flex items-center justify-between text-sm mt-2">
            <span className="text-muted-foreground">Category Avg</span>
            <span className="font-mono font-medium">
              {MOCK_INSIGHTS.categoryBenchmark.avgScore}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{brand.brand_name}</span>
            <span className="font-mono font-bold text-primary">
              {MOCK_INSIGHTS.categoryBenchmark.brandScore}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            +{(MOCK_INSIGHTS.categoryBenchmark.brandScore - MOCK_INSIGHTS.categoryBenchmark.avgScore).toFixed(1)} above category average
          </p>
        </CardContent>
      </Card>

      {/* Competitive Set */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Swords className="h-4 w-4 text-primary" />
            Competitive Set
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex items-center justify-between text-sm font-medium">
            <span>{brand.brand_name}</span>
            <span className="font-mono text-primary">
              {MOCK_INSIGHTS.weightedBrandScore}
            </span>
          </div>
          {MOCK_INSIGHTS.competitiveSet.map((comp) => (
            <div key={comp.name} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{comp.name}</span>
              <span className="font-mono">{comp.score}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export default function BrandAdvancedInsights({
  brand,
  unlocked,
}: BrandAdvancedInsightsProps) {
  if (!unlocked) {
    return (
      <BlurOverlay>
        <InsightCards brand={brand} />
      </BlurOverlay>
    );
  }

  return <InsightCards brand={brand} />;
}
