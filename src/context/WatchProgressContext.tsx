'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface WatchProgressContextValue {
  watchedIds: string[];
  watchlistIds: string[];
  isWatched: (id: string) => boolean;
  isInWatchlist: (id: string) => boolean;
  toggleWatched: (id: string) => void;
  toggleWatchlist: (id: string) => void;
  clearAll: () => void;
}

const WatchProgressContext = createContext<WatchProgressContextValue | null>(null);

const STORAGE_KEY = 'marvel-multiverse-watch-progress-v1';

export function WatchProgressProvider({ children }: { children: React.ReactNode }) {
  const [watchedIds, setWatchedIds] = useState<string[]>([]);
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { watchedIds?: string[]; watchlistIds?: string[] };
        if (Array.isArray(parsed.watchedIds)) setWatchedIds(parsed.watchedIds);
        if (Array.isArray(parsed.watchlistIds)) setWatchlistIds(parsed.watchlistIds);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ watchedIds, watchlistIds }));
    } catch {
      // Ignore storage errors
    }
  }, [watchedIds, watchlistIds, hydrated]);

  const isWatched = useCallback((id: string) => watchedIds.includes(id), [watchedIds]);
  const isInWatchlist = useCallback((id: string) => watchlistIds.includes(id), [watchlistIds]);

  const toggleWatched = useCallback((id: string) => {
    setWatchedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const toggleWatchlist = useCallback((id: string) => {
    setWatchlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const clearAll = useCallback(() => {
    setWatchedIds([]);
    setWatchlistIds([]);
  }, []);

  return (
    <WatchProgressContext.Provider
      value={{
        watchedIds,
        watchlistIds,
        isWatched,
        isInWatchlist,
        toggleWatched,
        toggleWatchlist,
        clearAll,
      }}
    >
      {children}
    </WatchProgressContext.Provider>
  );
}

export function useWatchProgress() {
  const ctx = useContext(WatchProgressContext);
  if (!ctx) {
    throw new Error('useWatchProgress must be used within WatchProgressProvider');
  }
  return ctx;
}
