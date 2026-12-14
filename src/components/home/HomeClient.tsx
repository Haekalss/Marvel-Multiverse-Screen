'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Film,
  GitBranch,
  Search,
  Shield,
  Shuffle,
  Star,
  User,
  Zap,
} from 'lucide-react';
import { CHARACTERS, MOVIES_AND_SERIES, UNIVERSES, UNIVERSE_MAP } from '@/data';
import { UniverseId } from '@/types/archive';
import { useLanguage } from '@/context/LanguageContext';
import { MarvelLogo } from '@/components/ui/MarvelLogo';
import { StatusBadge, UniverseBadge } from '@/components/ui/UniverseBadge';

const POWER_LABELS: { key: keyof (typeof CHARACTERS)[number]['powerGrid']; label: string }[] = [
  { key: 'intelligence', label: 'INT' },
  { key: 'strength', label: 'STR' },
  { key: 'speed', label: 'SPD' },
  { key: 'durability', label: 'DUR' },
  { key: 'energy', label: 'ENG' },
  { key: 'fightingSkills', label: 'FGT' },
];

export function HomeClient() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [dossierUniverse, setDossierUniverse] = useState<'all' | UniverseId>('all');
  const [dossierQuery, setDossierQuery] = useState('');
  const [activeCharSlug, setActiveCharSlug] = useState(CHARACTERS[0]?.slug ?? 'iron-man');
  const [isHoverPaused, setIsHoverPaused] = useState(false);

  const dossierPool = useMemo(() => {
    const q = dossierQuery.trim().toLowerCase();
    return CHARACTERS.filter((c) => {
      if (dossierUniverse !== 'all' && c.universeId !== dossierUniverse) return false;
      if (
        q &&
        !c.alias.toLowerCase().includes(q) &&
        !c.name.toLowerCase().includes(q) &&
        !(c.portrayedBy ?? '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [dossierUniverse, dossierQuery]);

  const activeIndex = useMemo(() => {
    const idx = dossierPool.findIndex((c) => c.slug === activeCharSlug);
    return idx >= 0 ? idx : 0;
  }, [dossierPool, activeCharSlug]);

  const selectedChar = dossierPool[activeIndex] ?? CHARACTERS[0];
  const selectedCharUniverse = UNIVERSE_MAP[selectedChar.universeId];
  const selectedPowerTotal = Object.values(selectedChar.powerGrid).reduce((sum, v) => sum + v, 0);

  // Build an 8-item dynamic window around activeIndex so the switcher tabs evolve as characters change
  const visibleTabs = useMemo(() => {
    if (dossierPool.length <= 8) return dossierPool;
    const windowSize = 8;
    const start = Math.max(0, Math.min(activeIndex - 3, dossierPool.length - windowSize));
    return dossierPool.slice(start, start + windowSize);
  }, [dossierPool, activeIndex]);

  // Start on a random character on client mount so initial dossier varies across visits
  useEffect(() => {
    if (CHARACTERS.length > 1) {
      const randomChar = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
      setActiveCharSlug(randomChar.slug);
    }
  }, []);

  // Auto-cycle through the active pool unless hovering or searching
  useEffect(() => {
    if (isHoverPaused || dossierQuery.trim() || dossierPool.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveCharSlug((prev) => {
        const curIdx = dossierPool.findIndex((c) => c.slug === prev);
        const nextIdx = curIdx >= 0 ? (curIdx + 1) % dossierPool.length : 0;
        return dossierPool[nextIdx].slug;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isHoverPaused, dossierQuery, dossierPool]);

  const handleStepChar = (delta: number) => {
    if (!dossierPool.length) return;
    const nextIdx = (activeIndex + delta + dossierPool.length) % dossierPool.length;
    setActiveCharSlug(dossierPool[nextIdx].slug);
  };

  const handleShuffleChar = () => {
    if (dossierPool.length <= 1) return;
    let next = dossierPool[Math.floor(Math.random() * dossierPool.length)];
    if (next.slug === selectedChar.slug) {
      next = dossierPool[(activeIndex + 1) % dossierPool.length];
    }
    setActiveCharSlug(next.slug);
  };

  const liveSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { movies: [], characters: [] };
    return {
      movies: MOVIES_AND_SERIES.filter(
        (m) => m.title.toLowerCase().includes(q) || String(m.releaseYear).includes(q)
      ).slice(0, 4),
      characters: CHARACTERS.filter(
        (c) => c.alias.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [searchQuery]);

  const topRatedReference = useMemo(
    () =>
      [...MOVIES_AND_SERIES]
        .filter((m) => m.status === 'released' && (m.rating ?? 0) > 0)
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.popularity ?? 0) - (a.popularity ?? 0))
        .slice(0, 6),
    []
  );

  const upcomingTitles = useMemo(
    () => MOVIES_AND_SERIES.filter((m) => m.status !== 'released').slice(0, 3),
    []
  );

  const easterEggNotes = useMemo(
    () => MOVIES_AND_SERIES.filter((m) => m.easterEggs && m.easterEggs.length > 0).slice(0, 3),
    []
  );

  const universeCounts = useMemo(() => {
    return UNIVERSES.reduce<Record<string, number>>((acc, u) => {
      acc[u.id] = MOVIES_AND_SERIES.filter((m) => m.universeId === u.id).length;
      return acc;
    }, {});
  }, []);

  return (
    <div className="bg-[#0D0F14] bg-tva-grid min-h-screen">
      {/* 1. MARVEL HANDBOOK MASTHEAD & LIVE LOOKUP */}
      <section className="border-b border-[#2A2F3D] bg-[#11141C]/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Encyclopedia Identity & Live Index Search */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="flex items-center gap-3">
              <MarvelLogo className="h-6 sm:h-7 w-auto" />
              <span className="text-[10px] sm:text-[11px] font-mono-code tracking-widest uppercase text-[#B8B0A2] border-l-2 border-[#E62429] pl-3 inline-flex items-center gap-1.5 truncate">
                <BookOpen className="w-3.5 h-3.5 text-[#E2B954] shrink-0" />
                {t('heroBadge')}
              </span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[0.94] text-[#F5F0E6] tracking-wide">
                MULTIVERSE SCREEN
                <span className="block text-[#E2B954]">ENCYCLOPEDIA</span>
              </h1>
              <p className="text-xs sm:text-base text-[#B8B0A2] max-w-xl leading-relaxed">
                A structured reference handbook documenting Marvel films, television series, character power grids, multiverse variants, and continuity links across studio realities.
              </p>
            </div>

            {/* Instant Encyclopedia Search Bar */}
            <div className="relative max-w-xl">
              <div className="flex items-center bg-[#0D0F14] border border-[#2A2F3D] focus-within:border-[#E2B954] rounded-xs px-3.5 py-2.5 gap-3">
                <Search className="w-4 h-4 text-[#E2B954] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Look up any film, series, character, or variant (e.g. Wolverine, Loki, Yondu)..."
                  className="w-full bg-transparent text-sm text-[#F5F0E6] placeholder:text-[#8B8376] focus:outline-none"
                />
              </div>

              {searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-[#151821] border border-[#2A2F3D] shadow-2xl rounded-xs p-3 space-y-3">
                  {liveSearchResults.movies.length === 0 && liveSearchResults.characters.length === 0 ? (
                    <p className="text-xs font-mono-code text-[#B8B0A2] py-2 text-center">
                      No matching archive entries found.
                    </p>
                  ) : (
                    <>
                      {liveSearchResults.movies.length > 0 && (
                        <div className="space-y-1">
                          <p className="text-[10px] font-mono-code text-[#8B8376] uppercase px-1">
                            Films &amp; Series
                          </p>
                          {liveSearchResults.movies.map((m) => (
                            <Link
                              key={m.id}
                              href={`/movies/${m.slug}`}
                              className="flex items-center justify-between px-2.5 py-1.5 hover:bg-[#1D212D] rounded-xs text-xs"
                            >
                              <span className="text-[#F5F0E6] font-medium flex items-center gap-2">
                                <Film className="w-3.5 h-3.5 text-[#E2B954]" />
                                {m.title} ({m.releaseYear})
                              </span>
                              <UniverseBadge universeId={m.universeId} size="xs" />
                            </Link>
                          ))}
                        </div>
                      )}
                      {liveSearchResults.characters.length > 0 && (
                        <div className="space-y-1">
                          <p className="text-[10px] font-mono-code text-[#8B8376] uppercase px-1">
                            Characters &amp; Variants
                          </p>
                          {liveSearchResults.characters.map((c) => (
                            <Link
                              key={c.id}
                              href={`/characters/${c.slug}`}
                              className="flex items-center justify-between px-2.5 py-1.5 hover:bg-[#1D212D] rounded-xs text-xs"
                            >
                              <span className="text-[#F5F0E6] font-medium flex items-center gap-2">
                                <User className="w-3.5 h-3.5 text-emerald-400" />
                                {c.alias} — <span className="text-[#B8B0A2]">{c.name}</span>
                              </span>
                              <UniverseBadge universeId={c.universeId} size="xs" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Archive Action Buttons & Concise Spec Line */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <Link
                href="/catalog"
                className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#E2B954] hover:bg-[#ECC86E] text-[#0D0F14] font-semibold font-mono-code text-xs uppercase tracking-wider clip-comic transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Open Full Index</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/timeline"
                className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 bg-[#151821] hover:bg-[#1D212D] border border-[#2A2F3D] text-[#F5F0E6] font-mono-code text-[11px] sm:text-xs uppercase tracking-wider clip-comic transition-colors"
              >
                <GitBranch className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Sacred Timeline</span>
              </Link>
            </div>

            <p className="text-[11px] font-mono-code text-[#B8B0A2] uppercase tracking-wider pt-2 border-t border-[#2A2F3D] max-w-md">
              <span className="text-[#F5F0E6] font-semibold">{MOVIES_AND_SERIES.length}</span> {t('statFilms')}
              {' • '}
              <span className="text-[#E2B954] font-semibold">{CHARACTERS.length}</span> {t('statVariants')}
              {' • '}
              <span className="text-emerald-400 font-semibold">{UNIVERSES.length}</span> {t('statUniverses')}
            </p>
          </div>

          {/* Right: 4-Volume Continuity Directory (Swipeable Strip on Mobile, Handbook Volumes on Desktop) */}
          <div className="lg:col-span-5 lg:bg-[#151821] lg:bg-halftone lg:border lg:border-[#2A2F3D] lg:clip-comic-lg lg:p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 lg:pb-2.5 border-b border-[#2A2F3D]">
              <span className="text-xs font-mono-code uppercase tracking-widest text-[#F5F0E6] inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#E2B954]" />
                REALITY VOLUMES
              </span>
              <span className="text-[10px] font-mono-code text-[#B8B0A2]">
                <span className="lg:hidden">SWIPE REALITIES</span>
                <span className="hidden lg:inline">OPEN VOLUME</span>
              </span>
            </div>

            <div className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-1 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
              {UNIVERSES.map((u, idx) => (
                <Link
                  key={u.id}
                  href={`/catalog?universe=${u.id}`}
                  className="min-w-[240px] sm:min-w-[260px] lg:min-w-0 shrink-0 snap-start group block p-3.5 bg-[#0D0F14] hover:bg-[#1D212D] border border-[#2A2F3D] hover:border-[#E2B954]/50 rounded-xs transition-colors"
                  style={{ borderLeftWidth: '4px', borderLeftColor: u.color }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="hidden lg:inline text-[10px] font-mono-code text-[#8B8376]">
                        VOL.{String(idx + 1).padStart(2, '0')}
                      </span>
                      <UniverseBadge universeId={u.id} size="xs" />
                      <h2 className="font-display text-lg sm:text-xl text-[#F5F0E6] group-hover:text-[#E2B954] transition-colors truncate">
                        {u.name}
                      </h2>
                    </div>
                    <span className="text-[11px] font-mono-code text-[#B8B0A2] shrink-0">
                      {universeCounts[u.id]} →
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#B8B0A2] line-clamp-2 leading-relaxed">
                    {u.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ARCHIVAL REFERENCE INDEX + EASTER EGGS VAULT (2-Column Editorial) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Highest Rated Archival Reference Entries (List/Table Style — Not Streaming!) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl text-[#F5F0E6]">
              TOP-RATED SCREEN ENTRIES
            </h2>
            <Link
              href="/catalog"
              className="text-xs font-mono-code text-[#B8B0A2] hover:text-[#E2B954] uppercase inline-flex items-center gap-1"
            >
              Full Index <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Horizontal Poster Strip */}
          <div className="flex md:hidden gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4">
            {topRatedReference.map((item, idx) => (
              <Link
                key={item.id}
                href={`/movies/${item.slug}`}
                className="w-40 shrink-0 snap-start bg-[#151821] border border-[#2A2F3D] clip-comic overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[2/3] bg-[#0D0F14]">
                  <img
                    src={item.posterUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/80 text-[10px] font-mono-code text-white rounded-xs">
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  {typeof item.rating === 'number' && (
                    <span className="absolute top-2 right-2 inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-black/80 text-[#E2B954] text-[10px] font-mono-code rounded-xs">
                      <Star className="w-2.5 h-2.5 fill-[#E2B954] text-[#E2B954]" />
                      {item.rating.toFixed(1)}
                    </span>
                  )}
                </div>
                <div className="p-2.5 space-y-1">
                  <UniverseBadge universeId={item.universeId} size="xs" />
                  <h3 className="font-display text-base text-[#F5F0E6] leading-tight truncate">
                    {item.title}
                  </h3>
                  <p className="text-[10px] font-mono-code text-[#B8B0A2]">{item.releaseYear}</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop Ranked Encyclopedia Table */}
          <div className="hidden md:block bg-[#151821] border border-[#2A2F3D] clip-comic overflow-hidden">
            <div className="grid grid-cols-12 gap-3 px-4 py-2.5 bg-[#0F1218] border-b border-[#2A2F3D] text-[10px] font-mono-code uppercase tracking-widest text-[#8B8376]">
              <span className="col-span-1 text-center">IDX</span>
              <span className="col-span-6">ENTRY &amp; SAGA PHASE</span>
              <span className="col-span-3">REALITY</span>
              <span className="col-span-2 text-right">RATING</span>
            </div>
            <div className="divide-y divide-[#232734]">
              {topRatedReference.map((item, idx) => (
                <Link
                  key={item.id}
                  href={`/movies/${item.slug}`}
                  className="grid grid-cols-12 items-center gap-3 px-4 py-3 hover:bg-[#1D212D] transition-colors group"
                >
                  <span className="col-span-1 font-mono-code text-xs text-[#8B8376] text-center tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="col-span-6 flex items-center gap-3 min-w-0">
                    <img
                      src={item.posterUrl}
                      alt={item.title}
                      className="w-9 h-13 object-cover rounded-xs border border-[#2A2F3D] shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-xl text-[#F5F0E6] group-hover:text-[#E2B954] transition-colors truncate leading-none">
                        {item.title}
                      </h3>
                      <p className="text-[11px] font-mono-code text-[#B8B0A2] mt-1 truncate">
                        {item.releaseYear} • {item.phase ?? item.type.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <div className="col-span-3">
                    <UniverseBadge universeId={item.universeId} size="xs" />
                  </div>
                  <div className="col-span-2 flex justify-end">
                    {typeof item.rating === 'number' && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#0D0F14] border border-[#E2B954]/35 text-[#E2B954] text-xs font-mono-code shrink-0 tabular-nums">
                        <Star className="w-3 h-3 fill-[#E2B954] text-[#E2B954]" />
                        {item.rating.toFixed(1)}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Easter Eggs & Upcoming Theatrical Calendar */}
        <div className="lg:col-span-5 space-y-6">
          {/* Upcoming Calendar */}
          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <h2 className="font-display text-3xl text-[#F5F0E6] flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                UPCOMING RELEASES
              </h2>
              <Link
                href="/watch-guide"
                className="text-xs font-mono-code text-emerald-400 hover:text-emerald-300 uppercase inline-flex items-center gap-1"
              >
                Watch Guide <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="bg-[#151821] border border-emerald-500/30 divide-y divide-[#232734] clip-comic">
              {upcomingTitles.map((item) => (
                <Link
                  key={item.id}
                  href={`/movies/${item.slug}`}
                  className="flex items-center justify-between gap-3 p-3.5 hover:bg-[#1D212D] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-display text-xl text-[#F5F0E6] truncate leading-none">
                      {item.title}
                    </p>
                    <p className="text-[11px] font-mono-code text-[#B8B0A2] mt-1">
                      {item.releaseDate ?? item.releaseYear}
                      {item.slug === 'avengers-doomsday' ? ' (Asia Release)' : ''}
                    </p>
                  </div>
                  <StatusBadge status={item.status} />
                </Link>
              ))}
            </div>
          </div>

          {/* Easter Eggs Annotations */}
          <div className="space-y-3">
            <h2 className="font-display text-3xl text-[#F5F0E6] flex items-center gap-2">
              <Eye className="w-5 h-5 text-[#E2B954]" />
              NOTABLE EASTER EGGS
            </h2>

            <div className="space-y-2.5">
              {easterEggNotes.map((movie) => (
                <Link
                  key={movie.id}
                  href={`/movies/${movie.slug}`}
                  className="block p-3.5 bg-[#151821] hover:bg-[#1D212D] border border-[#2A2F3D] hover:border-[#E2B954]/50 rounded-xs transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-display text-lg text-[#F5F0E6] leading-none">
                      {movie.title}
                    </span>
                    <span className="text-[10px] font-mono-code text-[#E2B954]">
                      {movie.easterEggs?.length} NOTES →
                    </span>
                  </div>
                  <p className="text-xs text-[#B8B0A2] line-clamp-2 leading-relaxed">
                    {movie.easterEggs?.[0]}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
