import type { BrandEntry, BrandRankingEntry } from '@/types/brand';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  getMockBrandRanking,
  getMockBrand,
} from '@/lib/brand/extraction';
import type { BrandProfile } from '@/types/brand';

/**
 * Supabase brand_dictionary 우선 조회.
 * 없으면 mock 브랜드 목록 사용.
 */
export async function getCachedBrandDictionary(): Promise<BrandEntry[]> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from('brand_dictionary')
      .select('*')
      .order('brand_name');

    if (data && data.length > 0) {
      return data.map((row) => ({
        brand_id: row.brand_id,
        brand_name: row.brand_name,
        category: row.category,
        handles: row.handles || [],
        hashtags: row.hashtags || [],
        logo_url: row.logo_url ?? undefined,
      })) as BrandEntry[];
    }
  } catch {
    // DB 에러 시 mock 폴백
  }
  return getMockBrandRanking().map((r) => ({
    brand_id: r.brand_id,
    brand_name: r.brand_name,
    category: r.category,
    handles: [],
    hashtags: [],
    logo_url: r.logo_url,
  }));
}

/**
 * 브랜드 랭킹: dictionary 연동 시 getCachedBrandDictionary 기반으로 교체.
 * 현재는 메트릭이 DB에 없어 mock 반환.
 */
export async function getCachedBrandRanking(): Promise<BrandRankingEntry[]> {
  return getMockBrandRanking();
}

/**
 * 브랜드 프로필: dictionary에 있으면 DB 기반, 메트릭은 mock.
 */
export async function getCachedBrand(brandId: string): Promise<BrandProfile | null> {
  return getMockBrand(brandId);
}
