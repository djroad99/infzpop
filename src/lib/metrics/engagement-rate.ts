import type { InfluencerPost } from '@/types/influencer';

export function calculateER(posts: InfluencerPost[], followers: number): number {
  if (!posts.length || followers === 0) return 0;

  const window = posts.slice(0, 12);
  const engagements = window.map(p => p.likes + p.comments);

  // Use median for robustness
  const sorted = [...engagements].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  const medianEngagement =
    sorted.length % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];

  return (medianEngagement / followers) * 100;
}

export function calculateERMean(posts: InfluencerPost[], followers: number): number {
  if (!posts.length || followers === 0) return 0;

  const window = posts.slice(0, 12);
  const totalEngagement = window.reduce((sum, p) => sum + p.likes + p.comments, 0);
  const avgEngagement = totalEngagement / window.length;

  return (avgEngagement / followers) * 100;
}

export function calculateERByFormat(
  posts: InfluencerPost[],
  followers: number
): Record<string, number> {
  // Stub for format-based ER (would need post type data)
  return {
    all: calculateER(posts, followers),
  };
}
