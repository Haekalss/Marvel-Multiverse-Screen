'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Circle,
  Eye,
  ListChecks,
  Sparkles,
  Tv,
} from 'lucide-react';
import { MOVIES_AND_SERIES, getMovieById } from '@/data';
import { WATCH_PATHS } from '@/data/watchPaths';
import { useWatchProgress } from '@/context/WatchProgressContext';
import { useLanguage } from '@/context/LanguageContext';
import { StatusBadge, UniverseBadge } from '@/components/ui/UniverseBadge';

export function WatchGuideClient() {
  const { t } = useLanguage();
  const { watchedIds, watchlistIds, isWatched, isInWatchlist, toggleWatched, toggleWatchlist } =
    useWatchProgress();
  const [activeTab, setActiveTab] = useState<'paths' | 'watchlist'>('paths');
  const [selectedPathId, setSelectedPathId] = useState(WATCH_PATHS[0].id);

  const activePath = WATCH_PATHS.find((p) => p.id === selectedPathId) ?? WATCH_PATHS[0];
  const pathMovies = activePath.movieIds
    .map((id) => getMovieById(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const pathWatchedCount = pathMovies.filter((m) => isWatched(m.id)).length;
  const pathPct = pathMovies.length ? Math.round((pathWatchedCount / pathMovies.length) * 100) : 0;

  const totalReleased = MOVIES_AND_SERIES.filter((m) => m.status === 'released').length;
  const totalWatched = watchedIds.length;

  const savedWatchlistMovies = watchlistIds
    .map((id) => getMovieById(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <div className="bg-[#0D0F14] bg-tva-grid min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Header + Readiness Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#2A2F3D]">
          <div className="space-y-2">
            <p className="text-xs font-mono-code text-emerald-400 uppercase tracking-widest inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              OFFICIAL MARVEL &amp; DISNEY+ MARATHON PLANNER
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#F5F0E6] leading-none">
              {t('watchGuideTitle')}
            </h1>
            <p className="text-sm text-[#B8B0A2] max-w-2xl">
              Curated marathon watch orders covering Marvel Studios’ Countdown to Avengers: Doomsday, the 5-title fast track, Spider-Verse, Mystic Arc, and the Defenders Saga.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="bg-[#151821] border border-[#2A2F3D] px-4 py-3 clip-comic">
              <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase">Watched</p>
              <p className="font-display text-3xl text-emerald-400 leading-none mt-1">
                {totalWatched} <span className="text-lg text-[#8B8376]">/ {totalReleased}</span>
              </p>
            </div>
            <div className="bg-[#151821] border border-[#2A2F3D] px-4 py-3 clip-comic">
              <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase">Watchlist</p>
              <p className="font-display text-3xl text-[#E2B954] leading-none mt-1">
                {savedWatchlistMovies.length}
              </p>
            </div>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex bg-[#151821] border border-[#2A2F3D] p-1 rounded-xs">
          <button
            type="button"
            onClick={() => setActiveTab('paths')}
            className={`px-4 py-2 text-xs font-mono-code uppercase tracking-wider rounded-xs inline-flex items-center gap-2 transition-colors ${
              activeTab === 'paths'
                ? 'bg-[#E2B954] text-[#0D0F14] font-semibold'
                : 'text-[#B8B0A2] hover:text-[#F5F0E6]'
            }`}
          >
            <ListChecks className="w-4 h-4" />
            {t('watchGuidePaths')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('watchlist')}
            className={`px-4 py-2 text-xs font-mono-code uppercase tracking-wider rounded-xs inline-flex items-center gap-2 transition-colors ${
              activeTab === 'watchlist'
                ? 'bg-[#E2B954] text-[#0D0F14] font-semibold'
                : 'text-[#B8B0A2] hover:text-[#F5F0E6]'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            {t('watchGuideWatchlist')} ({savedWatchlistMovies.length})
          </button>
        </div>

        {activeTab === 'paths' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Curated Path Cards: Horizontal Swipe Strip on Mobile, Sticky Vertical Stack on Desktop */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
              {WATCH_PATHS.map((path) => {
                const count = path.movieIds.filter((id) => isWatched(id)).length;
                const pct = Math.round((count / path.movieIds.length) * 100);
                const selected = path.id === activePath.id;

                return (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => setSelectedPathId(path.id)}
                    className={`min-w-[260px] sm:min-w-[290px] lg:min-w-0 lg:w-full snap-start shrink-0 text-left p-4 bg-[#151821] border clip-comic transition-all ${
                      selected
                        ? 'border-[#E2B954]/60 shadow-lg bg-[#1D212D]'
                        : 'border-[#2A2F3D] hover:border-[#8B8376]'
                    }`}
                    style={{
                      borderLeftWidth: '4px',
                      borderLeftColor: path.accentColor,
                    }}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-code mb-1">
                      <span className="uppercase" style={{ color: path.accentColor }}>
                        {path.badge}
                      </span>
                      <span className="text-[#F5F0E6] font-semibold">{pct}%</span>
                    </div>
                    <h2 className="font-display text-2xl leading-tight text-[#F5F0E6]">{path.title}</h2>
                    <div className="mt-3 h-1.5 bg-[#0D0F14] rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: path.accentColor }}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] font-mono-code text-[#B8B0A2]">
                      {count} of {path.movieIds.length} completed • Target: {path.targetTitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Path Roadmap */}
            <div className="lg:col-span-8 bg-[#151821] border border-[#2A2F3D] border-t-2 border-t-[#E62429] clip-comic-lg p-5 sm:p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#2A2F3D]">
                <div>
                  <span
                    className="text-[11px] font-mono-code uppercase tracking-widest"
                    style={{ color: activePath.accentColor }}
                  >
                    {activePath.badge}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#F5F0E6] leading-none mt-1">
                    {activePath.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#B8B0A2] mt-1.5">{activePath.subtitle}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-display text-4xl leading-none" style={{ color: activePath.accentColor }}>
                    {pathPct}%
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {pathMovies.map((movie, idx) => {
                  const watched = isWatched(movie.id);
                  const saved = isInWatchlist(movie.id);
                  return (
                    <div
                      key={movie.id}
                      className={`flex items-center gap-3 sm:gap-4 p-3 rounded-xs border transition-colors ${
                        watched
                          ? 'bg-emerald-500/10 border-emerald-500/30'
                          : 'bg-[#0D0F14] border-[#2A2F3D] hover:border-[#8B8376]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleWatched(movie.id)}
                        aria-label={`Mark ${movie.title} as watched`}
                        className="w-11 h-11 -ml-1 flex items-center justify-center shrink-0 text-[#B8B0A2] hover:text-emerald-400 transition-colors"
                      >
                        {watched ? (
                          <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                        ) : (
                          <Circle className="w-6 h-6" />
                        )}
                      </button>

                      <span className="hidden sm:inline-block w-6 text-center font-mono-code text-xs text-[#8B8376]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="w-12 h-18 object-cover rounded-xs shrink-0 border border-[#2A2F3D]"
                      />

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <UniverseBadge universeId={movie.universeId} size="xs" />
                          <span className="text-[11px] font-mono-code text-[#B8B0A2]">
                            {movie.releaseYear}
                          </span>
                          {movie.type === 'series' && movie.seasons && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono-code text-[#F5F0E6] bg-[#1D212D] border border-[#2A2F3D] px-1.5 py-0.5 rounded-xs">
                              <Tv className="w-3 h-3 text-[#E2B954]" />
                              {movie.seasons}S • {movie.episodes} EP
                            </span>
                          )}
                          {movie.easterEggs && movie.easterEggs.length > 0 && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono-code text-[#E2B954] bg-[#E2B954]/12 px-1.5 py-0.5 rounded-xs">
                              <Eye className="w-3 h-3" />
                              {movie.easterEggs.length} EASTER EGGS
                            </span>
                          )}
                        </div>
                        <Link
                          href={`/movies/${movie.slug}`}
                          className={`block font-display text-xl sm:text-2xl leading-none hover:text-[#E2B954] transition-colors truncate ${
                            watched ? 'text-emerald-200 line-through decoration-emerald-400/60' : 'text-[#F5F0E6]'
                          }`}
                        >
                          {movie.title}
                        </Link>
                        {movie.incursionNote && (
                          <p className="text-xs text-[#B8B0A2] line-clamp-1">{movie.incursionNote}</p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleWatchlist(movie.id)}
                        title={saved ? 'Remove from Watchlist' : 'Add to Watchlist'}
                        className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xs border transition-colors shrink-0 ${
                          saved
                            ? 'bg-[#E2B954]/20 border-[#E2B954] text-[#E2B954]'
                            : 'bg-[#151821] border-[#2A2F3D] text-[#B8B0A2] hover:text-[#F5F0E6]'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#151821] border border-[#2A2F3D] clip-comic-lg p-6 space-y-4">
            <h2 className="font-display text-3xl text-[#F5F0E6]">MY SAVED WATCHLIST</h2>
            {savedWatchlistMovies.length === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm text-[#B8B0A2]">
                  No titles saved to your watchlist yet. Click the bookmark icon on any Watch Guide item or film dossier to save it here.
                </p>
                <Link
                  href="/catalog"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#E2B954] hover:bg-[#ECC86E] text-[#0D0F14] font-semibold text-xs font-mono-code uppercase tracking-wider clip-comic"
                >
                  Explore Catalog <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {savedWatchlistMovies.map((movie) => {
                  const watched = isWatched(movie.id);
                  return (
                    <div
                      key={movie.id}
                      className="flex items-center gap-3 p-3 bg-[#0D0F14] border border-[#2A2F3D] rounded-xs"
                    >
                      <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className="w-12 h-16 object-cover rounded-xs shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <UniverseBadge universeId={movie.universeId} size="xs" />
                          <StatusBadge status={movie.status} />
                        </div>
                        <Link
                          href={`/movies/${movie.slug}`}
                          className="block font-display text-xl text-[#F5F0E6] hover:text-[#E2B954] truncate"
                        >
                          {movie.title}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleWatched(movie.id)}
                        className={`px-2.5 py-1.5 text-[11px] font-mono-code uppercase rounded-xs border inline-flex items-center gap-1 ${
                          watched
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                            : 'bg-[#151821] border-[#2A2F3D] text-[#D6CFC2]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {watched ? 'Watched' : 'Mark'}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
