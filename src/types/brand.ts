export interface BrandEntry {
  brand_id: string;
  brand_name: string;
  category: string;
  handles: string[];
  hashtags: string[];
  logo_url?: string;
  cached_logo_url?: string;
}

export interface BrandMetrics {
  mentions_7d: number;
  mentions_14d: number;
  mentions_30d: number;
  unique_creators_7d: number;
  engagement_weighted_score_7d: number;
  rising_score_7d: number;
}

export interface BrandRankingEntry {
  rank: number;
  brand_id: string;
  brand_name: string;
  category: string;
  logo_url?: string;
  mentions_7d: number;
  unique_creators_7d: number;
  engagement_weighted_score_7d: number;
  rising_score_7d: number;
}

export interface BrandProfile {
  brand: BrandEntry;
  metrics: BrandMetrics;
  top_creators: BrandTopCreator[];
  top_posts: BrandTopPost[];
}

export interface BrandTopCreator {
  username: string;
  full_name: string;
  profile_pic_url: string;
  mentions_count: number;
  avg_engagement: number;
}

export interface BrandTopPost {
  post_id: string;
  username: string;
  thumbnail_url: string;
  likes: number;
  comments: number;
  caption_snippet: string;
  timestamp: string;
}

export type BrandSortField =
  | 'mentions'
  | 'unique_creators'
  | 'engagement_weighted'
  | 'rising';
