'use client';

import { useEffect, useState } from 'react';

const clientPosterCache = new Map<string, string>();

export function useTmdbPoster(
  title: string,
  year: number,
  type: 'movie' | 'series',
  fallbackUrl: string
) {
  const cacheKey = `${type}:${title}:${year}`;
  const [posterUrl, setPosterUrl] = useState<string>(
    () => clientPosterCache.get(cacheKey) ?? fallbackUrl
  );

  useEffect(() => {
    if (fallbackUrl.startsWith('http')) {
      setPosterUrl(fallbackUrl);
      return;
    }

    if (clientPosterCache.has(cacheKey)) {
      setPosterUrl(clientPosterCache.get(cacheKey)!);
      return;
    }

    let cancelled = false;
    const params = new URLSearchParams({
      title,
      year: String(year),
      type,
    });

    fetch(`/api/tmdb/poster?${params.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { posterUrl?: string | null } | null) => {
        if (!cancelled && data?.posterUrl) {
          clientPosterCache.set(cacheKey, data.posterUrl);
          setPosterUrl(data.posterUrl);
        }
      })
      .catch(() => {
        // Keep fallback SVG silently
      });

    return () => {
      cancelled = true;
    };
  }, [cacheKey, title, year, type, fallbackUrl]);

  return posterUrl;
}
