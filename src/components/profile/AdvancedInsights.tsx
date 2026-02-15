'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import BlurOverlay from '@/components/paywall/BlurOverlay';
import {
  Award,
  BarChart3,
  ShieldAlert,
  Megaphone,
  TrendingUp,
  Lightbulb,
  Users,
  Briefcase,
} from 'lucide-react';
import type { InfluencerProfile, InfluencerMetrics } from '@/types/influencer';

interface AdvancedInsightsProps {
  profile: InfluencerProfile;
  metrics: InfluencerMetrics;
  unlocked: boolean;
}

interface InsightCard {
  title: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export default function AdvancedInsights({
  profile,
  metrics,
  unlocked,
}: AdvancedInsightsProps) {
  const insights: InsightCard[] = [
    {
      title: 'Quality Score Pack',
      icon: <Award className="h-5 w-5 text-purple-500" />,
      content: (
        <div className="space-y-1">
          <p className="text-sm">Content Quality: <span className="font-semibold">87/100</span></p>
          <p className="text-sm">Audience Authenticity: <span className="font-semibold">92%</span></p>
          <p className="text-sm">Consistency Score: <span className="font-semibold">78/100</span></p>
        </div>
      ),
    },
    {
      title: 'Category Benchmarks',
      icon: <BarChart3 className="h-5 w-5 text-blue-500" />,
      content: (
        <div className="space-y-1">
          <p className="text-sm">
            ER vs {profile.category} avg: <span className="font-semibold text-green-600">+1.2%</span>
          </p>
          <p className="text-sm">
            Followers rank: <span className="font-semibold">Top 15%</span>
          </p>
          <p className="text-sm">
            Growth vs category: <span className="font-semibold text-green-600">Above avg</span>
          </p>
        </div>
      ),
    },
    {
      title: 'Brand Safety / Risk',
      icon: <ShieldAlert className="h-5 w-5 text-red-500" />,
      content: (
        <div className="space-y-1">
          <p className="text-sm">
            Risk Level:{' '}
            <span className="font-semibold">
              {metrics.risk_flags.length === 0 ? 'Low' : 'Medium'}
            </span>
          </p>
          <p className="text-sm">
            Flags: {metrics.risk_flags.length === 0 ? 'None detected' : metrics.risk_flags.join(', ')}
          </p>
          <p className="text-sm">Brand Safety Score: <span className="font-semibold">94/100</span></p>
        </div>
      ),
    },
    {
      title: 'Sponsored Density',
      icon: <Megaphone className="h-5 w-5 text-amber-500" />,
      content: (
        <div className="space-y-1">
          <p className="text-sm">
            Sponsored Posts: <span className="font-semibold">{(metrics.sponsored_ratio * 100).toFixed(1)}%</span>
          </p>
          <p className="text-sm">
            Optimal Range: <span className="font-semibold">15-30%</span>
          </p>
          <p className="text-sm">
            Status:{' '}
            <span className="font-semibold">
              {metrics.sponsored_ratio <= 0.3 ? 'Healthy' : 'Over-saturated'}
            </span>
          </p>
        </div>
      ),
    },
    {
      title: 'Trend Panel 30/90d',
      icon: <TrendingUp className="h-5 w-5 text-green-500" />,
      content: (
        <div className="space-y-1">
          <p className="text-sm">
            30d Growth: <span className="font-semibold">{(metrics.growth_rate_30d * 100).toFixed(2)}%</span>
          </p>
          <p className="text-sm">
            90d Growth: <span className="font-semibold">+4.8%</span>
          </p>
          <p className="text-sm">
            Momentum: <span className="font-semibold text-green-600">Upward</span>
          </p>
        </div>
      ),
    },
    {
      title: 'Fit Score Explanations',
      icon: <Lightbulb className="h-5 w-5 text-yellow-500" />,
      content: (
        <div className="space-y-1">
          <p className="text-sm">
            Overall Fit: <span className="font-semibold">{metrics.fit_score} ({metrics.fit_grade})</span>
          </p>
          <p className="text-sm">Audience Overlap: <span className="font-semibold">72%</span></p>
          <p className="text-sm">Content Alignment: <span className="font-semibold">High</span></p>
        </div>
      ),
    },
    {
      title: 'Lookalike Suggestions',
      icon: <Users className="h-5 w-5 text-indigo-500" />,
      content: (
        <div className="space-y-1">
          <p className="text-sm">Similar Creator 1: <span className="font-semibold">@style_maven</span></p>
          <p className="text-sm">Similar Creator 2: <span className="font-semibold">@trend_setter_k</span></p>
          <p className="text-sm">Similar Creator 3: <span className="font-semibold">@daily_inspo</span></p>
        </div>
      ),
    },
    {
      title: 'Campaign Usage Guidance',
      icon: <Briefcase className="h-5 w-5 text-teal-500" />,
      content: (
        <div className="space-y-1">
          <p className="text-sm">Best For: <span className="font-semibold">Product Reviews, Unboxing</span></p>
          <p className="text-sm">Recommended Budget: <span className="font-semibold">$500-$2,000</span></p>
          <p className="text-sm">Ideal Duration: <span className="font-semibold">1-3 months</span></p>
        </div>
      ),
    },
  ];

  const content = (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {insights.map((insight) => (
        <Card key={insight.title} className="border">
          <CardHeader className="pb-2 p-4">
            <CardTitle className="flex items-center gap-2 text-sm">
              {insight.icon}
              {insight.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            {insight.content}
          </CardContent>
        </Card>
      ))}
    </div>
  );

  if (!unlocked) {
    return <BlurOverlay>{content}</BlurOverlay>;
  }

  return content;
}
