'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, MessageCircle, Calendar, TrendingUp, BarChart3, ImageIcon } from 'lucide-react';
import type {
  InfluencerProfile,
  InfluencerMetrics,
  InfluencerPost,
} from '@/types/influencer';

interface ProfileDetailsProps {
  profile: InfluencerProfile;
  metrics: InfluencerMetrics;
  posts: InfluencerPost[];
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

function formatDate(timestamp: string): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ProfileDetails({
  metrics,
  posts,
}: ProfileDetailsProps) {
  const displayPosts = posts.slice(0, 6);

  return (
    <Accordion type="multiple" defaultValue={['recent-posts']} className="w-full">
      {/* Recent Posts */}
      <AccordionItem value="recent-posts">
        <AccordionTrigger className="text-base font-semibold">
          Recent Posts
        </AccordionTrigger>
        <AccordionContent>
          {displayPosts.length === 0 ? (
            <p className="text-sm text-muted-foreground">No recent posts available.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {displayPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden border">
                  {/* Thumbnail placeholder */}
                  <div className="relative aspect-square bg-muted flex items-center justify-center">
                    <ImageIcon className="h-8 w-8 text-muted-foreground/40" />
                    {post.is_sponsored && (
                      <span className="absolute top-1 right-1 rounded bg-yellow-500/90 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        Sponsored
                      </span>
                    )}
                  </div>
                  <CardContent className="p-2.5 space-y-1">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Heart className="h-3 w-3" />
                        {formatNumber(post.likes)}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="h-3 w-3" />
                        {formatNumber(post.comments)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.timestamp)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </AccordionContent>
      </AccordionItem>

      {/* Engagement Analysis */}
      <AccordionItem value="engagement-analysis">
        <AccordionTrigger className="text-base font-semibold">
          Engagement Analysis
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Card className="border bg-muted/40">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Heart className="h-4 w-4 text-rose-500" />
                  <span className="text-xs text-muted-foreground">Avg Likes</span>
                </div>
                <p className="text-lg font-bold">{formatNumber(metrics.avg_likes)}</p>
              </CardContent>
            </Card>

            <Card className="border bg-muted/40">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <MessageCircle className="h-4 w-4 text-blue-500" />
                  <span className="text-xs text-muted-foreground">Avg Comments</span>
                </div>
                <p className="text-lg font-bold">{formatNumber(metrics.avg_comments)}</p>
              </CardContent>
            </Card>

            <Card className="border bg-muted/40">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="h-4 w-4 text-amber-500" />
                  <span className="text-xs text-muted-foreground">Sponsored Ratio</span>
                </div>
                <p className="text-lg font-bold">
                  {(metrics.sponsored_ratio * 100).toFixed(1)}%
                </p>
              </CardContent>
            </Card>
          </div>
        </AccordionContent>
      </AccordionItem>

      {/* Growth Trend */}
      <AccordionItem value="growth-trend">
        <AccordionTrigger className="text-base font-semibold">
          Growth Trend
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Card className="border bg-muted/40">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-xs text-muted-foreground">30d Growth Rate</span>
                </div>
                <p className="text-lg font-bold">
                  {metrics.growth_rate_30d >= 0 ? '+' : ''}
                  {(metrics.growth_rate_30d * 100).toFixed(2)}%
                </p>
              </CardContent>
            </Card>

            <Card className="border bg-muted/40">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="h-4 w-4 text-indigo-500" />
                  <span className="text-xs text-muted-foreground">Trend Slope</span>
                </div>
                <p className="text-lg font-bold">
                  {metrics.trend_slope >= 0 ? '+' : ''}
                  {metrics.trend_slope.toFixed(3)}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {metrics.trend_slope > 0.01
                    ? 'Accelerating growth'
                    : metrics.trend_slope > 0
                      ? 'Steady growth'
                      : 'Declining'}
                </p>
              </CardContent>
            </Card>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
