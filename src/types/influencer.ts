export interface InfluencerProfile {
  username: string;
  full_name: string;
  bio: string;
  profile_pic_url: string;
  cached_pic_url?: string;
  followers: number;
  following: number;
  posts_count: number;
  category: string;
  is_verified: boolean;
  external_url?: string;
}

export interface InfluencerMetrics {
  er_by_followers: number;
  avg_likes: number;
  avg_comments: number;
  avg_saves?: number;
  avg_shares?: number;
  fit_score: number;
  fit_grade: 'S' | 'A' | 'B' | 'C';
  growth_rate_30d: number;
  trend_slope: number;
  risk_flags: string[];
  sponsored_ratio: number;
}

export interface InfluencerPost {
  id: string;
  shortcode: string;
  thumbnail_url: string;
  cached_thumbnail_url?: string;
  caption: string;
  likes: number;
  comments: number;
  timestamp: string;
  is_sponsored: boolean;
}

export interface InfluencerCacheEntry {
  username: string;
  profile: InfluencerProfile;
  metrics: InfluencerMetrics;
  recent_posts: InfluencerPost[];
  last_updated_at: string;
}

export interface RankingEntry {
  rank: number;
  username: string;
  full_name: string;
  profile_pic_url: string;
  category: string;
  followers: number;
  er_by_followers: number;
  fit_score: number;
  fit_grade: 'S' | 'A' | 'B' | 'C';
  growth_rate_30d: number;
  risk_flags: string[];
}

export type RankingSortField =
  | 'followers'
  | 'er_by_followers'
  | 'fit_score'
  | 'growth_rate_30d';

export type CategoryFilter =
  | 'all'
  | 'beauty'
  | 'fashion'
  | 'food'
  | 'tech'
  | 'parenting'
  | 'fitness'
  | 'travel'
  | 'lifestyle';
