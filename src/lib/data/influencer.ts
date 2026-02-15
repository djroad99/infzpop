import type { InfluencerCacheEntry, RankingEntry } from '@/types/influencer';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { getMockInfluencer, getMockRankingData } from '@/lib/adapters/instagram';

/**
 * Supabase influencer_cache 우선 조회, 없으면 mock 반환.
 * 서버(API/Server Component) 전용.
 */
export async function getCachedInfluencer(
  username: string
): Promise<InfluencerCacheEntry | null> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from('influencer_cache')
      .select('profile_data_json')
      .eq('username', username)
      .single();

    if (data?.profile_data_json) {
      return data.profile_data_json as unknown as InfluencerCacheEntry;
    }
  } catch {
    // DB 에러 시 mock 폴백
  }
  return getMockInfluencer(username);
}

/**
 * 랭킹 목록: Supabase에서 전부 읽어서 RankingEntry[] 형태로 반환.
 * 없거나 비어 있으면 mock 반환.
 */
export async function getCachedRanking(): Promise<RankingEntry[]> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: rows } = await supabase
      .from('influencer_cache')
      .select('username, profile_data_json')
      .order('last_updated_at', { ascending: false });

    if (rows && rows.length > 0) {
      const entries: RankingEntry[] = rows
        .map((row) => {
          const entry = row.profile_data_json as unknown as InfluencerCacheEntry;
          if (!entry?.profile || !entry?.metrics) return null;
          return {
            rank: 0,
            username: entry.username,
            full_name: entry.profile.full_name,
            profile_pic_url: entry.profile.profile_pic_url,
            category: entry.profile.category,
            followers: entry.profile.followers,
            er_by_followers: entry.metrics.er_by_followers,
            fit_score: entry.metrics.fit_score,
            fit_grade: entry.metrics.fit_grade,
            growth_rate_30d: entry.metrics.growth_rate_30d,
            risk_flags: entry.metrics.risk_flags,
          };
        })
        .filter((e): e is RankingEntry => e !== null);

      // fit_score 기준 정렬 후 rank 부여
      entries.sort((a, b) => b.fit_score - a.fit_score);
      return entries.map((e, i) => ({ ...e, rank: i + 1 }));
    }
  } catch {
    // DB 에러 시 mock 폴백
  }
  return getMockRankingData();
}
