const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_IMG = 'https://image.tmdb.org/t/p';

interface TmdbResult {
  posterUrl: string | null;
  backdropUrl: string | null;
}

const serverCache = new Map<string, TmdbResult>();

function normalizeTitle(title: string): string {
  return title
    .replace(/^Marvel’s\s+/i, '')
    .replace(/^Marvel's\s+/i, '')
    .replace(/\*/g, '')
    .replace(/’/g, "'")
    .trim();
}

export async function fetchTmdbMedia(
  title: string,
  year?: number,
  type: 'movie' | 'series' = 'movie'
): Promise<TmdbResult> {
  const apiKey = process.env.TMDB_API_KEY?.trim();
  if (!apiKey) {
    return { posterUrl: null, backdropUrl: null };
  }

  const cleanTitle = normalizeTitle(title);
  const cacheKey = `${type}:${cleanTitle}:${year ?? ''}`;
  const cached = serverCache.get(cacheKey);
  if (cached) return cached;

  try {
    const endpoint = type === 'series' ? 'search/tv' : 'search/movie';
    const runSearch = async (withYear: boolean) => {
      const params = new URLSearchParams({
        api_key: apiKey,
        query: cleanTitle,
        include_adult: 'false',
      });
      if (withYear && year) {
        params.set(type === 'series' ? 'first_air_date_year' : 'year', String(year));
      }
      const res = await fetch(`${TMDB_BASE}/${endpoint}?${params.toString()}`, {
        next: { revalidate: 86400 },
      });
      if (!res.ok) return null;
      const data = (await res.json()) as {
        results?: { poster_path?: string | null; backdrop_path?: string | null }[];
      };
      return data.results?.find((r) => r.poster_path) ?? data.results?.[0] ?? null;
    };

    const top = (await runSearch(true)) ?? (await runSearch(false));
    const result: TmdbResult = {
      posterUrl: top?.poster_path ? `${TMDB_IMG}/w500${top.poster_path}` : null,
      backdropUrl: top?.backdrop_path ? `${TMDB_IMG}/w1280${top.backdrop_path}` : null,
    };
    serverCache.set(cacheKey, result);
    return result;
  } catch {
    return { posterUrl: null, backdropUrl: null };
  }
}
