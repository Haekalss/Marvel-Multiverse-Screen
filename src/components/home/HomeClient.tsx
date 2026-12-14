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

      {/* 2. OFFICIAL HANDBOOK CHARACTER PROFILE & POWER GRID EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-mono-code text-[#E2B954] uppercase tracking-widest inline-flex items-center gap-2">
              <span className="w-2 h-2 bg-[#E62429] inline-block" />
              CHARACTER DOSSIER PROFILE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#F5F0E6] mt-1">
              CHARACTER DOSSIER &amp; POWER GRID
            </h2>
          </div>
          <Link
            href="/catalog?tab=characters"
            className="text-xs font-mono-code text-[#B8B0A2] hover:text-[#E2B954] uppercase tracking-wider inline-flex items-center gap-1"
          >
            Browse All {CHARACTERS.length} Characters <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div
          className="bg-[#151821] bg-halftone border border-[#2A2F3D] border-t-2 border-t-[#E62429] clip-comic-lg p-5 md:p-6 space-y-5"
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
        >
          {/* Universe Filter + Search + Auto-Cycle / Shuffle Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[#2A2F3D]">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 sm:flex-wrap">
              <button
                type="button"
                onClick={() => {
                  setDossierUniverse('all');
                  setDossierQuery('');
                }}
                className={`min-h-[36px] shrink-0 px-2.5 py-1 text-[11px] font-mono-code uppercase tracking-wider rounded-xs border transition-colors ${
                  dossierUniverse === 'all'
                    ? 'bg-[#E2B954]/15 text-[#E2B954] border-[#E2B954]/60 font-semibold'
                    : 'bg-[#0D0F14] text-[#B8B0A2] border-[#2A2F3D] hover:border-[#8B8376]'
                }`}
              >
                All ({CHARACTERS.length})
              </button>
              {UNIVERSES.map((u) => {
                const active = dossierUniverse === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      setDossierUniverse(u.id);
                      const firstMatch = CHARACTERS.find((c) => c.universeId === u.id);
                      if (firstMatch) setActiveCharSlug(firstMatch.slug);
                    }}
                    className={`min-h-[36px] shrink-0 px-2.5 py-1 text-[11px] font-mono-code uppercase tracking-wider rounded-xs border transition-colors inline-flex items-center gap-1.5 ${
                      active
                        ? 'bg-[#1D212D] text-[#F5F0E6] font-semibold'
                        : 'bg-[#0D0F14] text-[#B8B0A2] border-[#2A2F3D] hover:border-[#8B8376]'
                    }`}
                    style={active ? { borderColor: u.color } : undefined}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: u.color }} />
                    {u.code}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full lg:w-auto">
              <div className="relative w-full sm:w-52 lg:w-56">
                <Search className="w-3.5 h-3.5 text-[#B8B0A2] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={dossierQuery}
                  onChange={(e) => {
                    setDossierQuery(e.target.value);
                  }}
                  placeholder="Jump to any character..."
                  className="w-full min-h-[40px] bg-[#0D0F14] border border-[#2A2F3D] focus:border-[#E2B954] rounded-xs pl-8 pr-2.5 py-1.5 text-xs text-[#F5F0E6] placeholder:text-[#8B8376] outline-none"
                />
              </div>

              <div className="flex items-center justify-between sm:justify-start gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStepChar(-1)}
                  title="Previous character"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-[#0D0F14] border border-[#2A2F3D] hover:border-[#E2B954] text-[#F5F0E6] rounded-xs transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-2 text-[11px] font-mono-code text-[#B8B0A2] tabular-nums">
                  {dossierPool.length > 0 ? `${activeIndex + 1}/${dossierPool.length}` : '0/0'}
                </span>
                <button
                  type="button"
                  onClick={() => handleStepChar(1)}
                  title="Next character"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-[#0D0F14] border border-[#2A2F3D] hover:border-[#E2B954] text-[#F5F0E6] rounded-xs transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleShuffleChar}
                  title="Randomize character"
                  className="min-h-[40px] flex-1 sm:flex-none justify-center px-3 py-1.5 bg-[#0D0F14] border border-[#2A2F3D] hover:border-[#E2B954]/60 text-[#E2B954] rounded-xs text-[11px] font-mono-code uppercase inline-flex items-center gap-1 transition-colors"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Random
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Sliding Window Tabs */}
          {dossierPool.length === 0 ? (
            <div className="py-3 text-xs font-mono-code text-[#E2B954]">
              No characters match &ldquo;{dossierQuery}&rdquo; in this universe filter.
            </div>
          ) : (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#2A2F3D]">
              {visibleTabs.map((c) => {
                const active = c.slug === selectedChar.slug;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveCharSlug(c.slug)}
                    className={`min-h-[36px] px-3 py-1.5 text-[11px] sm:text-xs font-mono-code uppercase tracking-wider rounded-xs border shrink-0 transition-colors ${
                      active
                        ? 'bg-[#E2B954] text-[#0D0F14] border-[#E2B954] font-semibold'
                        : 'bg-[#0D0F14] text-[#B8B0A2] border-[#2A2F3D] hover:border-[#8B8376]'
                    }`}
                  >
                    {c.alias}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Encyclopedia File (Compact Side-by-Side Header on Mobile, Full Grid on Desktop) */}
          <div key={selectedChar.id} className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-center">
            {/* Desktop Portrait */}
            <div className="hidden md:block md:col-span-3">
              <Link
                href={`/characters/${selectedChar.slug}`}
                className="block aspect-[3/4] bg-[#0D0F14] border border-[#2A2F3D] clip-comic overflow-hidden group"
                style={{ borderTopWidth: '3px', borderTopColor: selectedCharUniverse.color }}
              >
                <img
                  src={selectedChar.imageUrl}
                  alt={selectedChar.alias}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
            </div>

            <div className="md:col-span-5 space-y-3">
              {/* Mobile Compact Header Row: Portrait + Identity */}
              <div className="flex md:hidden items-start gap-3.5">
                <Link
                  href={`/characters/${selectedChar.slug}`}
                  className="w-24 aspect-[3/4] bg-[#0D0F14] border border-[#2A2F3D] clip-comic overflow-hidden shrink-0"
                  style={{ borderTopWidth: '3px', borderTopColor: selectedCharUniverse.color }}
                >
                  <img
                    src={selectedChar.imageUrl}
                    alt={selectedChar.alias}
                    className="w-full h-full object-cover object-top"
                  />
                </Link>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <UniverseBadge universeId={selectedChar.universeId} size="xs" />
                    <span
                      className={`px-1.5 py-0.5 text-[9px] font-mono-code font-semibold tracking-widest uppercase border rounded-xs ${
                        selectedChar.status === 'alive'
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                          : selectedChar.status === 'deceased'
                            ? 'bg-rose-500/15 text-rose-300 border-rose-500/40'
                            : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                      }`}
                    >
                      {selectedChar.status}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl text-[#F5F0E6] leading-tight">
                    {selectedChar.alias}
                  </h3>
                  <p className="text-[11px] font-mono-code text-[#B8B0A2] line-clamp-2">
                    {selectedChar.name} • {selectedChar.portrayedBy ?? 'Ensemble'}
                  </p>
                  <span className="inline-block text-[10px] font-mono-code text-emerald-400 uppercase">
                    {selectedChar.movieIds.length} APPEARANCES
                  </span>
                </div>
              </div>

              {/* Desktop Title & Metadata */}
              <div className="hidden md:block space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <UniverseBadge universeId={selectedChar.universeId} size="xs" />
                  <span
                    className={`px-2 py-0.5 text-[10px] font-mono-code font-semibold tracking-widest uppercase border rounded-xs ${
                      selectedChar.status === 'alive'
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                        : selectedChar.status === 'deceased'
                          ? 'bg-rose-500/15 text-rose-300 border-rose-500/40'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                    }`}
                  >
                    {selectedChar.status}
                  </span>
                  <span className="text-[11px] font-mono-code text-emerald-400 uppercase">
                    {selectedChar.movieIds.length} SCREEN APPEARANCES
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-4xl text-[#F5F0E6] leading-none">
                    {selectedChar.alias}
                  </h3>
                  <p className="text-xs font-mono-code text-[#B8B0A2] mt-1">
                    {selectedChar.name} • {selectedChar.portrayedBy ?? 'Ensemble'}
                  </p>
                  {selectedChar.firstComic && (
                    <p className="text-[11px] font-mono-code text-[#E2B954] mt-1">
                      COMIC DEBUT: {selectedChar.firstComic}
                    </p>
                  )}
                </div>
              </div>
              {selectedChar.firstComic && (
                <p className="md:hidden text-[11px] font-mono-code text-[#E2B954]">
                  COMIC DEBUT: {selectedChar.firstComic}
                </p>
              )}
              <p className="text-xs sm:text-sm text-[#D6CFC2] leading-relaxed">{selectedChar.bio}</p>

              {selectedChar.insiderTrivia?.[0] && (
                <p className="text-xs text-[#E8E0D0] bg-[#0D0F14] border-l-2 border-[#E2B954] border-y border-r border-y-[#2A2F3D] border-r-[#2A2F3D] px-3 py-2 rounded-xs leading-relaxed">
                  <strong className="font-mono-code text-[#E2B954] uppercase mr-1.5">Editorial Note:</strong>
                  {selectedChar.insiderTrivia[0]}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <Shield className="w-3.5 h-3.5 text-[#E62429] mr-1" />
                {selectedChar.affiliation.map((team) => (
                  <span
                    key={team}
                    className="px-2 py-0.5 bg-[#0D0F14] border border-[#2A2F3D] text-[11px] font-mono-code text-[#B8B0A2] rounded-xs"
                  >
                    {team}
                  </span>
                ))}
              </div>

              <Link
                href={`/characters/${selectedChar.slug}`}
                className="min-h-[40px] inline-flex items-center gap-2 pt-1 text-xs font-mono-code uppercase tracking-wider text-[#E2B954] hover:text-[#ECC86E]"
              >
                Open Complete Character File <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Power Grid Matrix (2-Col Compact Grid on Mobile, 1-Col on Desktop) */}
            <div className="md:col-span-4 bg-[#0D0F14] border border-[#2A2F3D] p-3.5 sm:p-4 rounded-xs space-y-2.5">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#2A2F3D]">
                <p className="text-[11px] font-mono-code uppercase tracking-widest text-[#F5F0E6] flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-[#E2B954]" />
                  POWER GRID (1–7)
                </p>
                <span className="text-[11px] font-mono-code text-[#E2B954] tabular-nums">
                  TOTAL {selectedPowerTotal}/42
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 md:gap-y-2.5">
                {POWER_LABELS.map(({ key, label }) => {
                  const val = selectedChar.powerGrid[key];
                  return (
                    <div key={key} className="flex items-center gap-2 sm:gap-3 text-xs font-mono-code">
                      <span className="w-7 sm:w-8 text-[#B8B0A2]">{label}</span>
                      <div className="flex-1 h-2 bg-[#1D212D] rounded-xs overflow-hidden">
                        <div
                          className="h-full transition-all duration-500"
                          style={{
                            width: `${(val / 7) * 100}%`,
                            background: `linear-gradient(90deg, ${selectedCharUniverse.color}, #E2B954)`,
                          }}
                        />
                      </div>
                      <span className="w-4 sm:w-6 text-right text-[#F5F0E6] tabular-nums">{val}</span>
                    </div>
                  );
                })}
              </div>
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
