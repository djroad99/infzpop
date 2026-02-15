import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { getCachedInfluencer } from '@/lib/data/influencer';

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get('q');

  if (!username) {
    return NextResponse.json({ error: 'Missing query parameter' }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Sign in to search' }, { status: 401 });
  }

  const handle = username.replace('@', '').trim();
  const result = await getCachedInfluencer(handle);

  if (!result) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  return NextResponse.json(result);
}
