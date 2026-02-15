import { NextResponse } from 'next/server';
import { getCachedRanking } from '@/lib/data/influencer';

export async function GET() {
  const entries = await getCachedRanking();
  return NextResponse.json(entries);
}
