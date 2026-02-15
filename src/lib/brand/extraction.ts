import type { BrandProfile, BrandEntry, BrandMetrics, BrandRankingEntry, BrandTopCreator, BrandTopPost } from '@/types/brand';

const BRAND_DICTIONARY: BrandEntry[] = [
  {
    brand_id: 'innisfree',
    brand_name: 'Innisfree',
    category: 'beauty',
    handles: ['@innisfreeofficial', '@innisfree_kr'],
    hashtags: ['#이니스프리', '#innisfree'],
    logo_url: '/placeholder-brand.png',
  },
  {
    brand_id: 'samsung',
    brand_name: 'Samsung',
    category: 'tech',
    handles: ['@samsung', '@samsungkorea'],
    hashtags: ['#삼성', '#samsung', '#갤럭시'],
    logo_url: '/placeholder-brand.png',
  },
  {
    brand_id: 'nike',
    brand_name: 'Nike',
    category: 'fitness',
    handles: ['@nike', '@nikekorea'],
    hashtags: ['#나이키', '#nike', '#justdoit'],
    logo_url: '/placeholder-brand.png',
  },
  {
    brand_id: 'olive_young',
    brand_name: 'Olive Young',
    category: 'beauty',
    handles: ['@oliveyoung_official'],
    hashtags: ['#올리브영', '#oliveyoung'],
    logo_url: '/placeholder-brand.png',
  },
  {
    brand_id: 'zara',
    brand_name: 'Zara',
    category: 'fashion',
    handles: ['@zara'],
    hashtags: ['#자라', '#zara'],
    logo_url: '/placeholder-brand.png',
  },
  {
    brand_id: 'starbucks',
    brand_name: 'Starbucks',
    category: 'food',
    handles: ['@starbuckskorea', '@starbucks'],
    hashtags: ['#스타벅스', '#starbucks'],
    logo_url: '/placeholder-brand.png',
  },
  {
    brand_id: 'apple',
    brand_name: 'Apple',
    category: 'tech',
    handles: ['@apple'],
    hashtags: ['#애플', '#apple', '#아이폰'],
    logo_url: '/placeholder-brand.png',
  },
  {
    brand_id: 'adidas',
    brand_name: 'Adidas',
    category: 'fitness',
    handles: ['@adidas', '@adidaskorea'],
    hashtags: ['#아디다스', '#adidas'],
    logo_url: '/placeholder-brand.png',
  },
];

const MOCK_BRAND_METRICS: Record<string, BrandMetrics> = {
  innisfree: { mentions_7d: 342, mentions_14d: 680, mentions_30d: 1450, unique_creators_7d: 89, engagement_weighted_score_7d: 8.5, rising_score_7d: 12.3 },
  samsung: { mentions_7d: 567, mentions_14d: 1120, mentions_30d: 2340, unique_creators_7d: 156, engagement_weighted_score_7d: 9.2, rising_score_7d: 8.7 },
  nike: { mentions_7d: 423, mentions_14d: 850, mentions_30d: 1780, unique_creators_7d: 112, engagement_weighted_score_7d: 7.8, rising_score_7d: 5.4 },
  olive_young: { mentions_7d: 289, mentions_14d: 560, mentions_30d: 1200, unique_creators_7d: 78, engagement_weighted_score_7d: 7.1, rising_score_7d: 15.6 },
  zara: { mentions_7d: 198, mentions_14d: 390, mentions_30d: 820, unique_creators_7d: 65, engagement_weighted_score_7d: 6.3, rising_score_7d: 9.1 },
  starbucks: { mentions_7d: 456, mentions_14d: 900, mentions_30d: 1900, unique_creators_7d: 134, engagement_weighted_score_7d: 8.0, rising_score_7d: 3.2 },
  apple: { mentions_7d: 612, mentions_14d: 1200, mentions_30d: 2500, unique_creators_7d: 178, engagement_weighted_score_7d: 9.5, rising_score_7d: 7.8 },
  adidas: { mentions_7d: 312, mentions_14d: 620, mentions_30d: 1300, unique_creators_7d: 92, engagement_weighted_score_7d: 6.9, rising_score_7d: 4.1 },
};

function generateMockTopCreators(brandId: string): BrandTopCreator[] {
  void brandId; // used for future real implementation
  const names = ['beauty_queen', 'tech_reviewer', 'foodie_daily', 'fitness_joon', 'fashion_mina'];
  return names.slice(0, 5).map((username, i) => ({
    username,
    full_name: `Creator ${i + 1}`,
    profile_pic_url: '/placeholder-avatar.png',
    mentions_count: Math.floor(Math.random() * 20) + 3,
    avg_engagement: Math.random() * 5 + 2,
  }));
}

function generateMockTopPosts(brandId: string): BrandTopPost[] {
  return Array.from({ length: 6 }, (_, i) => ({
    post_id: `${brandId}_bp_${i}`,
    username: `creator_${i}`,
    thumbnail_url: '/placeholder-post.png',
    likes: Math.floor(Math.random() * 15000) + 2000,
    comments: Math.floor(Math.random() * 1000) + 100,
    caption_snippet: `Great partnership with @${brandId}!`,
    timestamp: new Date(Date.now() - i * 86400000).toISOString(),
  }));
}

export function getMockBrand(brandId: string): BrandProfile | null {
  const brand = BRAND_DICTIONARY.find(b => b.brand_id === brandId);
  if (!brand) return null;

  const metrics = MOCK_BRAND_METRICS[brandId];
  if (!metrics) return null;

  return {
    brand,
    metrics,
    top_creators: generateMockTopCreators(brandId),
    top_posts: generateMockTopPosts(brandId),
  };
}

export function getMockBrandRanking(): BrandRankingEntry[] {
  return BRAND_DICTIONARY.map((brand, index) => {
    const metrics = MOCK_BRAND_METRICS[brand.brand_id]!;
    return {
      rank: index + 1,
      brand_id: brand.brand_id,
      brand_name: brand.brand_name,
      category: brand.category,
      logo_url: brand.logo_url,
      mentions_7d: metrics.mentions_7d,
      unique_creators_7d: metrics.unique_creators_7d,
      engagement_weighted_score_7d: metrics.engagement_weighted_score_7d,
      rising_score_7d: metrics.rising_score_7d,
    };
  }).sort((a, b) => b.mentions_7d - a.mentions_7d)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}

export function extractBrandMentions(caption: string): string[] {
  const mentions: string[] = [];

  for (const brand of BRAND_DICTIONARY) {
    for (const handle of brand.handles) {
      if (caption.toLowerCase().includes(handle.toLowerCase())) {
        mentions.push(brand.brand_id);
        break;
      }
    }
    if (!mentions.includes(brand.brand_id)) {
      for (const tag of brand.hashtags) {
        if (caption.toLowerCase().includes(tag.toLowerCase())) {
          mentions.push(brand.brand_id);
          break;
        }
      }
    }
  }

  return Array.from(new Set(mentions));
}
