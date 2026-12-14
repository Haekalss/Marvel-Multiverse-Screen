'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Drawer } from 'vaul';
import { ArrowLeft, ArrowRight, Film, GitBranch, GitMerge, Sparkles, Tv, X } from 'lucide-react';
import { MovieOrSeries } from '@/types/archive';
import { UNIVERSE_MAP, getConnectedMovies } from '@/data';
import { StatusBadge, UniverseBadge } from '@/components/ui/UniverseBadge';

interface MobileTimelineProps {
  movies: MovieOrSeries[];
}

const CONVERGENCE_HUBS = new Set([
  'the-avengers-2012',
  'the-defenders-series',
  'avengers-infinity-war',
  'avengers-endgame',
  'spider-man-no-way-home',
  'avengers-doomsday',
  'avengers-secret-wars',
]);

const ERA_JUMPS = [
  { label: '1998–07', year: 1998 },
  { label: '2008–15', year: 2008 },
  { label: '2016–19', year: 2016 },
  { label: '2021–23', year: 2021 },
  { label: '2024–25', year: 2024 },
  { label: '2026–27', year: 2026 },
];

export function MobileTimeline({ movies }: MobileTimelineProps) {
  const [selectedMovie, setSelectedMovie] = useState<MovieOrSeries | null>(null);
  const yearRefs = useRef<Record<number, HTMLDivElement | null>>({});

  // Group chronologically by releaseYear so cards never stack without clear landmarks
  const yearGroups = useMemo(() => {
    const groups: { year: number; items: MovieOrSeries[] }[] = [];
    for (const m of movies) {
      const last = groups[groups.length - 1];
      if (!last || last.year !== m.releaseYear) {
        groups.push({ year: m.releaseYear, items: [m] });
      } else {
        last.items.push(m);
      }
    }
    return groups;
  }, [movies]);

  const scrollToYear = (targetYear: number) => {
    const exact = yearGroups.find((g) => g.year >= targetYear);
    if (!exact) return;
    const el = yearRefs.current[exact.year];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectedConnected = useMemo(
    () => (selectedMovie ? getConnectedMovies(selectedMovie).slice(0, 6) : []),
    [selectedMovie]
  );

  return (
    <div className="min-h-screen bg-[#07070B] bg-tva-grid text-slate-100 pb-12">
      {/* Sticky Minimal Header + Era Jump Strip */}
      <header className="sticky top-0 z-30 bg-[#07070B]/95 backdrop-blur-md border-b border-white/10">
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/"
              className="min-h-[40px] px-3 bg-[#12121A] border border-white/15 active:bg-white/10 rounded-xs inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase text-slate-200 shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <div className="min-w-0">
              <h1 className="font-display text-2xl leading-none text-white tracking-wide truncate">
                SACRED TIMELINE
              </h1>
              <p className="text-[10px] font-mono-code text-emerald-400 uppercase tracking-wider">
                {movies.length} CHRONICLE NODES
              </p>
            </div>
          </div>
        </div>

        {/* Quick Era Jump Bar */}
        <div className="px-4 pb-2.5 flex items-center gap-1.5 overflow-x-auto">
          <span className="text-[10px] font-mono-code text-slate-500 uppercase shrink-0 mr-1">
            ERA:
          </span>
          {ERA_JUMPS.map((era) => (
            <button
              key={era.label}
              type="button"
              onClick={() => scrollToYear(era.year)}
              className="min-h-[34px] px-2.5 py-1 bg-[#12121A] hover:bg-[#1B1B27] active:border-emerald-400 border border-white/15 rounded-xs text-[11px] font-mono-code text-slate-200 shrink-0 transition-colors"
            >
              {era.label}
            </button>
          ))}
        </div>
      </header>

      {/* Clean Single Sacred Spine + Precision Branch Spurs */}
      <div className="relative px-4 pt-5 max-w-xl mx-auto">
        {/* Centered Continuous Loki Sacred Spine (exact x = 28px -> left-[28px] inside px-4 container = left-[12px] + 16px pad -> place inside relative wrapper at left-7 = 28px) */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-[15px] top-3 bottom-4 w-[2px] -translate-x-1/2 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,185,129,0.25) 0%, rgba(16,185,129,0.85) 18%, rgba(250,204,21,0.75) 55%, rgba(16,185,129,0.95) 100%)',
              boxShadow: '0 0 10px rgba(16,185,129,0.35)',
            }}
          />

          <div className="space-y-6">
            {yearGroups.map((group) => (
              <section
                key={group.year}
                ref={(el) => {
                  yearRefs.current[group.year] = el as HTMLDivElement | null;
                }}
                className="scroll-mt-28 space-y-3"
              >
                {/* Year Milestone Anchor */}
                <div className="relative flex items-center pl-10">
                  <span
                    aria-hidden="true"
                    className="absolute left-[15px] -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#07070B] border-2 border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.7)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-[22px] w-4 h-[1px] bg-emerald-400/50"
                  />
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#10181A] border border-emerald-500/40 rounded-xs">
                    <span className="font-display text-lg leading-none text-emerald-300 tracking-wider">
                      {group.year}
                    </span>
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase">
                      {group.items.length} {group.items.length === 1 ? 'ENTRY' : 'ENTRIES'}
                    </span>
                  </div>
                </div>

                {/* Year's Timeline Nodes */}
                <div className="space-y-2.5">
                  {group.items.map((movie) => {
                    const universe = UNIVERSE_MAP[movie.universeId];
                    const isHub = CONVERGENCE_HUBS.has(movie.slug);
                    const nodeColor = isHub ? '#10B981' : universe.color;

                    return (
                      <div key={movie.id} className="relative pl-10">
                        {/* Precision Branch Dot centered identically on left-[15px] spine */}
                        <span
                          aria-hidden="true"
                          className={`absolute left-[15px] top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#07070B] ${
                            isHub ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5'
                          }`}
                          style={{
                            backgroundColor: nodeColor,
                            boxShadow: `0 0 8px ${nodeColor}`,
                          }}
                        />

                        {/* Branch Connector Curve / Spur into Card */}
                        <span
                          aria-hidden="true"
                          className="absolute left-[20px] top-1/2 -translate-y-1/2 w-5 h-[2px] rounded-full opacity-75"
                          style={{ backgroundColor: nodeColor }}
                        />

                        <button
                          type="button"
                          onClick={() => setSelectedMovie(movie)}
                          className={`w-full text-left bg-[#12121B] hover:bg-[#181825] active:scale-[0.99] transition-all clip-comic p-2.5 flex items-center gap-3 border ${
                            isHub ? 'border-emerald-500/45 shadow-[0_0_20px_rgba(16,185,129,0.12)]' : 'border-white/10'
                          }`}
                          style={{ borderLeftWidth: '3px', borderLeftColor: nodeColor }}
                        >
                          <img
                            src={movie.posterUrl}
                            alt={movie.title}
                            loading="lazy"
                            className="w-11 h-16 object-cover rounded-xs shrink-0 border border-white/10 bg-[#08080D]"
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <UniverseBadge universeId={movie.universeId} size="xs" surface="dark" />
                              <StatusBadge status={movie.status} surface="dark" />
                            </div>
                            <h3 className="font-display text-lg leading-tight text-white truncate">
                              {movie.title}
                            </h3>
                            <div className="flex items-center gap-2 text-[10px] font-mono-code text-slate-400">
                              <span className="inline-flex items-center gap-1 uppercase">
                                {movie.type === 'series' ? (
                                  <Tv className="w-3 h-3 text-sky-400" />
                                ) : (
                                  <Film className="w-3 h-3 text-slate-400" />
                                )}
                                {movie.type === 'series' && movie.seasons
                                  ? `${movie.seasons}S • ${movie.episodes} EP`
                                  : movie.phase ?? 'FILM'}
                              </span>
                              {isHub ? (
                                <span className="inline-flex items-center gap-0.5 text-emerald-400 font-semibold">
                                  <GitMerge className="w-3 h-3" />
                                  NEXUS HUB
                                </span>
                              ) : movie.isCrossover ? (
                                <span className="inline-flex items-center gap-0.5 text-amber-300">
                                  <GitBranch className="w-3 h-3" />
                                  BRANCH
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Tap-to-Open Node Bottom Sheet */}
      <Drawer.Root open={Boolean(selectedMovie)} onOpenChange={(o) => !o && setSelectedMovie(null)}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs" />
          <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 bg-[#14141E] border-t border-white/15 rounded-t-2xl outline-none max-h-[85dvh] flex flex-col">
            <div className="pt-3 pb-2 px-5 shrink-0">
              <div className="mx-auto h-1.5 w-12 rounded-full bg-white/20" />
            </div>
            {selectedMovie && (
              <>
                <div
                  data-vaul-no-drag
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-2 space-y-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Drawer.Title className="sr-only">{selectedMovie.title}</Drawer.Title>
                    <div className="flex gap-3.5 min-w-0 flex-1">
                      <img
                        src={selectedMovie.posterUrl}
                        alt={selectedMovie.title}
                        className="w-20 h-28 object-cover rounded-xs border border-white/15 shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <UniverseBadge universeId={selectedMovie.universeId} size="xs" surface="dark" />
                          <StatusBadge status={selectedMovie.status} surface="dark" />
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl leading-none text-white">
                          {selectedMovie.title}
                        </h2>
                        <p className="text-[11px] font-mono-code text-slate-400">
                          {selectedMovie.phase ? `${selectedMovie.phase} • ` : ''}
                          {selectedMovie.releaseDate ?? selectedMovie.releaseYear}
                          {selectedMovie.type === 'series' && selectedMovie.seasons
                            ? ` • ${selectedMovie.seasons}S / ${selectedMovie.episodes} EP`
                            : ''}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMovie(null)}
                      aria-label="Close preview"
                      className="w-10 h-10 flex items-center justify-center rounded-xs bg-[#0B0B11] border border-white/15 text-slate-300 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">{selectedMovie.synopsis}</p>

                  {selectedMovie.incursionNote && (
                    <p className="text-xs text-emerald-200 bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xs leading-relaxed flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{selectedMovie.incursionNote}</span>
                    </p>
                  )}

                  {selectedConnected.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-[10px] font-mono-code uppercase tracking-wider text-slate-400">
                        Connected Branches ({selectedConnected.length})
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedConnected.map((conn) => (
                          <button
                            key={conn.id}
                            type="button"
                            onClick={() => setSelectedMovie(conn)}
                            className="min-h-[34px] px-2.5 py-1 bg-[#0B0B11] border border-white/15 rounded-xs text-[11px] font-mono-code text-slate-200 hover:border-emerald-400/50"
                          >
                            {conn.title} ({conn.releaseYear})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="shrink-0 px-5 pt-3 pb-6 border-t border-white/10 bg-[#14141E]">
                  <Link
                    href={`/movies/${selectedMovie.slug}`}
                    onClick={() => setSelectedMovie(null)}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 bg-[#E62429] text-white font-mono-code text-xs uppercase tracking-widest clip-comic"
                  >
                    <span>Open Full Dossier</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </>
            )}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </div>
  );
}
