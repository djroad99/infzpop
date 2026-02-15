import { FIT_SCORE_WEIGHTS, FIT_GRADE_THRESHOLDS, SPONSORED_TAGS } from '@/lib/constants';
import type { InfluencerPost } from '@/types/influencer';

export interface FitScoreResult {
  score: number;
  grade: 'S' | 'A' | 'B' | 'C';
  components: {
    content_relevance: number;
    performance_index: number;
    ad_fatigue: number;
  };
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  beauty: ['뷰티', '메이크업', '스킨케어', 'beauty', 'makeup', 'skincare', '화장품', '립', '파운데이션'],
  fashion: ['패션', 'ootd', 'fashion', '코디', '스타일', 'style', '옷'],
  food: ['맛집', '먹방', 'food', 'recipe', '요리', '레시피', '카페'],
  tech: ['테크', 'tech', '리뷰', 'review', '언박싱', 'unboxing', '갤럭시', '아이폰'],
  parenting: ['육아', '아이', 'parenting', '엄마', '아빠', '유아'],
  fitness: ['운동', 'fitness', 'workout', '헬스', '다이어트', 'diet'],
  travel: ['여행', 'travel', '관광', '호텔', '맛집'],
  lifestyle: ['일상', 'lifestyle', 'daily', 'vlog', '루틴'],
};

export function calculateFitScore(
  posts: InfluencerPost[],
  category: string,
  erPercentile: number
): FitScoreResult {
  const recentPosts = posts.slice(0, 30);

  // Content Relevance: keyword match ratio
  const keywords = CATEGORY_KEYWORDS[category] || [];
  let matchCount = 0;
  for (const post of recentPosts) {
    const captionLower = post.caption.toLowerCase();
    if (keywords.some(kw => captionLower.includes(kw.toLowerCase()))) {
      matchCount++;
    }
  }
  const contentRelevance = recentPosts.length > 0 ? matchCount / recentPosts.length : 0;

  // Performance Index: ER percentile (0-1)
  const performanceIndex = Math.min(erPercentile, 1);

  // Ad Fatigue: sponsored ratio (lower is better)
  const sponsoredCount = recentPosts.filter(post => {
    const caption = post.caption.toLowerCase();
    return post.is_sponsored || SPONSORED_TAGS.some(tag => caption.includes(tag.toLowerCase()));
  }).length;
  const sponsoredRatio = recentPosts.length > 0 ? sponsoredCount / recentPosts.length : 0;
  const adFatigue = 1 - sponsoredRatio; // Invert: less ads = higher score

  // Weighted score
  const score =
    contentRelevance * FIT_SCORE_WEIGHTS.content_relevance +
    performanceIndex * FIT_SCORE_WEIGHTS.performance_index +
    adFatigue * FIT_SCORE_WEIGHTS.ad_fatigue;

  // Grade
  let grade: 'S' | 'A' | 'B' | 'C' = 'C';
  if (score >= FIT_GRADE_THRESHOLDS.S) grade = 'S';
  else if (score >= FIT_GRADE_THRESHOLDS.A) grade = 'A';
  else if (score >= FIT_GRADE_THRESHOLDS.B) grade = 'B';

  return {
    score,
    grade,
    components: {
      content_relevance: contentRelevance,
      performance_index: performanceIndex,
      ad_fatigue: adFatigue,
    },
  };
}
