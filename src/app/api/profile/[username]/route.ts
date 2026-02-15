import { NextRequest, NextResponse } from 'next/server';
import { getCachedInfluencer } from '@/lib/data/influencer';

export async function GET(
  _req: NextRequest,
  { params }: { params: { username: string } }
) {
  const username = params.username?.replace('@', '').trim();
  if (!username) {
    return NextResponse.json({ error: 'Missing username' }, { status: 400 });
  }

  const result = await getCachedInfluencer(username);
  if (!result) {
    return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
  }

  return NextResponse.json(result);
}
