'use client';

import Link from 'next/link';
import { Building2, TrendingUp, ArrowRight, MessageCircle, BarChart3, Flame } from 'lucide-react';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getMockBrandRanking } from '@/lib/brand/extraction';

function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return `${(num / 1_000_000).toFixed(1)}M`;
  }
  if (num >= 1_000) {
    return `${(num / 1_000).toFixed(1)}K`;
  }
  return num.toLocaleString();
}

function categoryColor(category: string): string {
  switch (category) {
    case 'beauty':
      return 'bg-pink-100 text-pink-700 hover:bg-pink-100/80';
    case 'tech':
      return 'bg-blue-100 text-blue-700 hover:bg-blue-100/80';
    case 'fitness':
      return 'bg-green-100 text-green-700 hover:bg-green-100/80';
    case 'fashion':
      return 'bg-purple-100 text-purple-700 hover:bg-purple-100/80';
    case 'food':
      return 'bg-orange-100 text-orange-700 hover:bg-orange-100/80';
    default:
      return 'bg-gray-100 text-gray-700 hover:bg-gray-100/80';
  }
}

export default function BrandInsightSection() {
  const allBrands = getMockBrandRanking();

  const topByMentions = allBrands.slice(0, 5);
  const topByRising = [...allBrands]
    .sort((a, b) => b.rising_score_7d - a.rising_score_7d)
    .slice(0, 5);

  return (
    <section className="w-full py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Building2 className="h-6 w-6 text-blue-500" />
          <h2 className="text-2xl font-bold tracking-tight">Brand Insights</h2>
        </div>
        <Link
          href="/brands"
          className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          View All Brands
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Brand Ranking Top 5 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Brand Ranking Top 5</h3>
          </div>
          <div className="space-y-3">
            {topByMentions.map((brand) => (
              <Link key={brand.brand_id} href={`/b/${brand.brand_id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer mb-3">
                  <CardContent className="flex items-center gap-4 p-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-bold shrink-0">
                      {brand.rank}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-sm truncate">
                          {brand.brand_name}
                        </CardTitle>
                        <Badge className={`text-xs capitalize border-0 ${categoryColor(brand.category)}`}>
                          {brand.category}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3" />
                          {formatNumber(brand.mentions_7d)} mentions
                        </span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {brand.engagement_weighted_score_7d.toFixed(1)} score
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Rising Brands Top 5 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Flame className="h-5 w-5 text-orange-500" />
            <h3 className="text-lg font-semibold">Rising Brands Top 5</h3>
          </div>
          <div className="space-y-3">
            {topByRising.map((brand, index) => (
              <Link key={brand.brand_id} href={`/b/${brand.brand_id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer mb-3">
                  <CardContent className="flex items-center gap-4 p-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 text-sm font-bold shrink-0">
                      {index + 1}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-sm truncate">
                          {brand.brand_name}
                        </CardTitle>
                        <Badge className={`text-xs capitalize border-0 ${categoryColor(brand.category)}`}>
                          {brand.category}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3" />
                          {formatNumber(brand.mentions_7d)} mentions
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="h-3 w-3 text-orange-500" />
                          +{brand.rising_score_7d.toFixed(1)} rising
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
