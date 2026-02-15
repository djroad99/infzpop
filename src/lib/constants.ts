export const PLAN_PRICE_USD = 14.99;

export const QUOTAS = {
  guest: {
    snapshots_per_day: parseInt(process.env.NEXT_PUBLIC_GUEST_SNAPSHOTS_PER_DAY || '3'),
    detail_preview_per_day: parseInt(process.env.NEXT_PUBLIC_GUEST_DETAIL_PREVIEW_PER_DAY || '1'),
    lists_limit: 0,
    csv_exports_per_month: 0,
    pdf_exports_per_month: 0,
  },
  member: {
    snapshots_per_day: parseInt(process.env.NEXT_PUBLIC_MEMBER_SNAPSHOTS_PER_DAY || '10'),
    detail_preview_per_day: parseInt(process.env.NEXT_PUBLIC_MEMBER_DETAIL_UNLOCKS_PER_DAY || '3'),
    lists_limit: parseInt(process.env.NEXT_PUBLIC_MEMBER_LISTS_LIMIT || '3'),
    csv_exports_per_month: 0,
    pdf_exports_per_month: 0,
  },
  pro: {
    snapshots_per_day: Infinity,
    detail_preview_per_day: parseInt(process.env.NEXT_PUBLIC_PRO_DETAIL_UNLOCKS_PER_MONTH || '100'),
    lists_limit: parseInt(process.env.NEXT_PUBLIC_PRO_LISTS_LIMIT || '10'),
    list_max_items: parseInt(process.env.NEXT_PUBLIC_PRO_LIST_MAX_ITEMS || '100'),
    csv_exports_per_month: parseInt(process.env.NEXT_PUBLIC_PRO_CSV_EXPORTS_PER_MONTH || '30'),
    pdf_exports_per_month: parseInt(process.env.NEXT_PUBLIC_PRO_PDF_EXPORTS_PER_MONTH || '10'),
  },
} as const;

export const CREEM_BASE_URL =
  process.env.CREEM_ENV === 'prod'
    ? 'https://api.creem.io'
    : 'https://test-api.creem.io';

export const CREEM_PRODUCT_PRO_ID = process.env.CREEM_PRODUCT_PRO_ID || '';

export const CACHE_TTL_HOURS = 24;

export const SPONSORED_TAGS = ['#광고', '#협찬', '#ad', '#sponsored', '#partnership'];

export const FIT_SCORE_WEIGHTS = {
  content_relevance: 0.55,
  performance_index: 0.35,
  ad_fatigue: 0.10,
} as const;

export const FIT_GRADE_THRESHOLDS = {
  S: 0.85,
  A: 0.65,
  B: 0.40,
  C: 0.0,
} as const;

export const CATEGORIES = [
  'beauty',
  'fashion',
  'food',
  'tech',
  'parenting',
  'fitness',
  'travel',
  'lifestyle',
] as const;

export const CSV_COLUMNS_V1 = [
  'platform',
  'handle',
  'profile_url',
  'category',
  'followers',
  'avg_likes_10',
  'avg_comments_10',
  'er_followers',
  'growth_30d',
  'fit_score',
  'risk_flags',
  'last_updated_at',
] as const;

export const BRAND_CSV_COLUMNS_V1 = [
  'brand_id',
  'brand_name',
  'category',
  'mentions_7d',
  'mentions_14d',
  'mentions_30d',
  'unique_creators_7d',
  'engagement_weighted_score_7d',
  'rising_score_7d',
  'top_creators',
  'top_posts',
  'last_updated_at',
] as const;
