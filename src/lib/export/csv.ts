import type { InfluencerCacheEntry } from '@/types/influencer';
import type { BrandProfile } from '@/types/brand';
import { CSV_COLUMNS_V1, BRAND_CSV_COLUMNS_V1 } from '@/lib/constants';

export function generateProfileCSV(entry: InfluencerCacheEntry): string {
  const headers = CSV_COLUMNS_V1.join(',');

  const row = [
    'instagram',
    entry.profile.username,
    `https://instagram.com/${entry.profile.username}`,
    entry.profile.category,
    entry.profile.followers,
    entry.metrics.avg_likes,
    entry.metrics.avg_comments,
    entry.metrics.er_by_followers.toFixed(2),
    (entry.metrics.growth_rate_30d * 100).toFixed(2),
    entry.metrics.fit_score.toFixed(2),
    `"${entry.metrics.risk_flags.join('; ')}"`,
    entry.last_updated_at,
  ].join(',');

  return `${headers}\n${row}\n`;
}

export function generateBrandCSV(profile: BrandProfile): string {
  const headers = BRAND_CSV_COLUMNS_V1.join(',');

  const row = [
    profile.brand.brand_id,
    profile.brand.brand_name,
    profile.brand.category,
    profile.metrics.mentions_7d,
    profile.metrics.mentions_14d,
    profile.metrics.mentions_30d,
    profile.metrics.unique_creators_7d,
    profile.metrics.engagement_weighted_score_7d.toFixed(2),
    profile.metrics.rising_score_7d.toFixed(2),
    `"${JSON.stringify(profile.top_creators.slice(0, 3).map(c => c.username))}"`,
    `"${JSON.stringify(profile.top_posts.slice(0, 3).map(p => p.post_id))}"`,
    new Date().toISOString(),
  ].join(',');

  return `${headers}\n${row}\n`;
}
