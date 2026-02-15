import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getAllMockInfluencers } from '@/lib/adapters/instagram';

/**
 * 데모용 시드: mock 인플루언서 데이터를 influencer_cache 에 넣는다.
 * POST /api/admin/seed, Header: x-seed-key: SEED_SECRET
 */
export async function POST(req: NextRequest) {
  const seedKey = req.headers.get('x-seed-key');
  const expected = process.env.SEED_SECRET;

  if (!expected || seedKey !== expected) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const supabase = createAdminClient();
    const entries = getAllMockInfluencers();

    for (const entry of entries) {
      await supabase.from('influencer_cache').upsert(
        {
          username: entry.username,
          profile_data_json: entry as unknown as Record<string, unknown>,
          last_updated_at: entry.last_updated_at,
        },
        { onConflict: 'username' }
      );
    }

    return NextResponse.json({
      ok: true,
      seeded: entries.length,
      message: `Seeded ${entries.length} influencers into influencer_cache`,
    });
  } catch (error) {
    console.error('Seed error:', error);
    return NextResponse.json(
      { error: 'Seed failed', detail: String(error) },
      { status: 500 }
    );
  }
}
