import { NextRequest, NextResponse } from 'next/server';
import { fetchTmdbMedia } from '@/lib/tmdb';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title');
  const yearParam = searchParams.get('year');
  const type = searchParams.get('type') === 'series' ? 'series' : 'movie';

  if (!title) {
    return NextResponse.json({ posterUrl: null, backdropUrl: null }, { status: 400 });
  }

  const year = yearParam ? Number(yearParam) : undefined;
  const media = await fetchTmdbMedia(title, Number.isFinite(year) ? year : undefined, type);

  return NextResponse.json(media, {
    headers: {
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
