'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Drawer } from 'vaul';
import { Film, RotateCcw, Search, SlidersHorizontal, Users, X } from 'lucide-react';
import { CHARACTERS, MOVIES_AND_SERIES, UNIVERSES } from '@/data';
import { UniverseId } from '@/types/archive';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useLanguage } from '@/context/LanguageContext';
import { ArchiveCard } from '@/components/ui/ArchiveCard';
import { UniverseBadge } from '@/components/ui/UniverseBadge';

type ReleaseToggle = 'all' | 'released' | 'upcoming';
type TypeFilter = 'all' | 'movie' | 'series';
type SortOption = 'rating' | 'popularity' | 'newest' | 'chronological';

const ALPHABET = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

export function CatalogClient() {
  const searchParams = useSearchParams();
  const initialUniverse = (searchParams.get('universe') as UniverseId | null) ?? 'all';
  const initialTab = searchParams.get('tab') === 'characters' ? 'characters' : 'media';
  const initialLetter = (searchParams.get('letter') ?? 'ALL').toUpperCase();

  const { isMobile } = useIsMobile();
  const { t } = useLanguage();
  const [catalogMode, setCatalogMode] = useState<'media' | 'characters'>(initialTab);
  const [query, setQuery] = useState('');
  const [releaseToggle, setReleaseToggle] = useState<ReleaseToggle>('all');
  const [selectedUniverse, setSelectedUniverse] = useState<UniverseId | 'all'>(initialUniverse);
  const [selectedType, setSelectedType] = useState<TypeFilter>('all');
  const [selectedLetter, setSelectedLetter] = useState<string>(initialLetter);
  const [onlyCrossovers, setOnlyCrossovers] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredMovies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOVIES_AND_SERIES.filter((m) => {
      if (q && !m.title.toLowerCase().includes(q) && !m.synopsis.toLowerCase().includes(q)) {
        return false;
      }
      if (releaseToggle === 'released' && m.status !== 'released') return false;
      if (releaseToggle === 'upcoming' && m.status === 'released') return false;
      if (selectedUniverse !== 'all' && m.universeId !== selectedUniverse) return false;
      if (selectedType !== 'all' && m.type !== selectedType) return false;
      if (onlyCrossovers && !m.isCrossover) return false;
      if (!isMobile && selectedLetter !== 'ALL') {
        const ch = m.title.trim().charAt(0).toUpperCase();
        if (ch !== selectedLetter) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') {
        const diff = (b.rating ?? 0) - (a.rating ?? 0);
        if (diff !== 0) return diff;
        return (b.popularity ?? 0) - (a.popularity ?? 0);
      }
      if (sortBy === 'popularity') {
        return (b.popularity ?? 0) - (a.popularity ?? 0);
      }
      if (sortBy === 'newest') {
        return b.releaseYear - a.releaseYear;
      }
      return a.releaseYear - b.releaseYear || a.timelineOrder - b.timelineOrder;
    });
  }, [query, releaseToggle, selectedUniverse, selectedType, onlyCrossovers, sortBy, selectedLetter, isMobile]);

  const filteredCharacters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARACTERS.filter((c) => {
      if (
        q &&
        !c.alias.toLowerCase().includes(q) &&
        !c.name.toLowerCase().includes(q) &&
        !c.affiliation.some((a) => a.toLowerCase().includes(q))
      ) {
        return false;
      }
      if (selectedUniverse !== 'all' && c.universeId !== selectedUniverse) return false;
      if (!isMobile && selectedLetter !== 'ALL') {
        const ch = c.alias.trim().charAt(0).toUpperCase();
        if (ch !== selectedLetter) return false;
      }
      return true;
    }).sort((a, b) => b.movieIds.length - a.movieIds.length);
  }, [query, selectedUniverse, selectedLetter, isMobile]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    if (catalogMode === 'media') {
      MOVIES_AND_SERIES.forEach((m) => {
        if (selectedUniverse === 'all' || m.universeId === selectedUniverse) {
          set.add(m.title.trim().charAt(0).toUpperCase());
        }
      });
    } else {
      CHARACTERS.forEach((c) => {
        if (selectedUniverse === 'all' || c.universeId === selectedUniverse) {
          set.add(c.alias.trim().charAt(0).toUpperCase());
        }
      });
    }
    return set;
  }, [catalogMode, selectedUniverse]);

  const activeFilterCount =
    (selectedUniverse !== 'all' ? 1 : 0) +
    (selectedType !== 'all' ? 1 : 0) +
    (onlyCrossovers ? 1 : 0) +
    (!isMobile && selectedLetter !== 'ALL' ? 1 : 0);

  const resetFilters = () => {
    setQuery('');
    setReleaseToggle('all');
    setSelectedUniverse('all');
    setSelectedType('all');
    setSelectedLetter('ALL');
    setOnlyCrossovers(false);
  };

  const FilterPanel = (
    <div className="space-y-5">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-mono-code uppercase tracking-widest text-[#B8B0A2]">
            Universe Branch
          </h3>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="hidden lg:inline-flex items-center gap-1 text-[10px] font-mono-code text-[#E2B954] hover:text-[#ECC86E] uppercase"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          )}
        </div>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedUniverse('all')}
            className={`w-full text-left px-3 py-2 text-xs font-mono-code rounded-xs border transition-colors ${
              selectedUniverse === 'all'
                ? 'bg-[#E2B954]/15 text-[#E2B954] border-[#E2B954]/60 font-semibold'
                : 'bg-[#0D0F14] text-[#B8B0A2] border-[#2A2F3D] hover:border-[#8B8376]'
            }`}
          >
            ALL UNIVERSES
          </button>
          {UNIVERSES.map((u) => {
            const active = selectedUniverse === u.id;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => setSelectedUniverse(active ? 'all' : u.id)}
                className="w-full text-left px-3 py-2 text-xs font-mono-code rounded-xs border flex items-center justify-between transition-colors"
                style={{
                  backgroundColor: active ? `${u.color}22` : '#0D0F14',
                  borderColor: active ? u.color : '#2A2F3D',
                  color: active ? '#F5F0E6' : '#B8B0A2',
                }}
              >
                <span className="truncate">{u.name}</span>
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: u.color }} />
              </button>
            );
          })}
        </div>
      </div>

      {catalogMode === 'media' && (
        <>
          <div className="space-y-2">
            <h3 className="text-[11px] font-mono-code uppercase tracking-widest text-[#B8B0A2]">
              Format
            </h3>
            <div className="grid grid-cols-3 gap-1.5">
              {(['all', 'movie', 'series'] as TypeFilter[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`py-2 text-[11px] font-mono-code uppercase rounded-xs border transition-colors ${
                    selectedType === type
                      ? 'bg-[#E2B954]/20 text-[#E2B954] border-[#E2B954]/60 font-semibold'
                      : 'bg-[#0D0F14] text-[#B8B0A2] border-[#2A2F3D] hover:border-[#8B8376]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between gap-3 p-3 bg-[#0D0F14] border border-[#2A2F3D] rounded-xs min-h-[44px] cursor-pointer">
            <span className="text-xs font-mono-code uppercase text-[#D6CFC2]">
              Multiverse Crossovers Only
            </span>
            <input
              type="checkbox"
              checked={onlyCrossovers}
              onChange={(e) => setOnlyCrossovers(e.target.checked)}
              className="accent-emerald-500 w-5 h-5"
            />
          </label>

          <div className="space-y-2">
            <h3 className="text-[11px] font-mono-code uppercase tracking-widest text-[#B8B0A2]">
              Sort Order
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
              {(
                [
                  { id: 'rating', label: 'Top Rated' },
                  { id: 'popularity', label: 'Most Popular' },
                  { id: 'newest', label: 'Newest' },
                  { id: 'chronological', label: 'Chronological' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortBy(opt.id)}
                  className={`min-h-[40px] px-3 py-2 text-left text-[11px] font-mono-code uppercase rounded-xs border transition-colors ${
                    sortBy === opt.id
                      ? 'bg-[#E2B954]/15 text-[#E2B954] border-[#E2B954]/60 font-semibold'
                      : 'bg-[#0D0F14] text-[#B8B0A2] border-[#2A2F3D] hover:border-[#8B8376]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="bg-[#0D0F14] bg-tva-grid min-h-screen">
      {/* Sleek Editorial Header + Unified Toolbar */}
      <div className="border-b border-[#2A2F3D] bg-[#11141C]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono-code text-[#E2B954] uppercase tracking-widest inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-[#E62429] inline-block" />
                MARVEL HANDBOOK DATABASE
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-[#F5F0E6] leading-none mt-1">
                {t('catalogTitle')}
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 w-full lg:w-auto">
              {/* Films vs Characters Switch */}
              <div className="grid grid-cols-2 sm:inline-flex bg-[#151821] border border-[#2A2F3D] p-1 rounded-xs">
                <button
                  type="button"
                  onClick={() => {
                    setCatalogMode('media');
                    setSelectedLetter('ALL');
                  }}
                  className={`min-h-[40px] px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-mono-code uppercase tracking-wider rounded-xs inline-flex items-center justify-center gap-1.5 transition-colors ${
                    catalogMode === 'media'
                      ? 'bg-[#E2B954] text-[#0D0F14] font-semibold'
                      : 'text-[#B8B0A2] hover:text-[#F5F0E6]'
                  }`}
                >
                  <Film className="w-3.5 h-3.5 shrink-0" />
                  <span>Films ({MOVIES_AND_SERIES.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCatalogMode('characters');
                    setSelectedLetter('ALL');
                  }}
                  className={`min-h-[40px] px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-mono-code uppercase tracking-wider rounded-xs inline-flex items-center justify-center gap-1.5 transition-colors ${
                    catalogMode === 'characters'
                      ? 'bg-[#E2B954] text-[#0D0F14] font-semibold'
                      : 'text-[#B8B0A2] hover:text-[#F5F0E6]'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span>Heroes ({CHARACTERS.length})</span>
                </button>
              </div>

              {catalogMode === 'media' && (
                <div className="grid grid-cols-3 sm:inline-flex bg-[#151821] border border-[#2A2F3D] p-1 rounded-xs">
                  {(
                    [
                      { id: 'all', label: t('filterAll') },
                      { id: 'released', label: t('filterReleased') },
                      { id: 'upcoming', label: `${t('filterUpcoming')} (3)` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setReleaseToggle(tab.id)}
                      className={`min-h-[38px] px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-mono-code uppercase tracking-wider rounded-xs transition-colors ${
                        releaseToggle === tab.id
                          ? tab.id === 'upcoming'
                            ? 'bg-emerald-500 text-[#0D0F14] font-semibold'
                            : 'bg-[#E2B954]/20 text-[#E2B954] border border-[#E2B954]/50 font-semibold'
                          : 'text-[#B8B0A2] hover:text-[#F5F0E6]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search + Mobile Filter Trigger / Desktop Status Line */}
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#E2B954] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  catalogMode === 'media'
                    ? `Search ${MOVIES_AND_SERIES.length} films & series...`
                    : `Search ${CHARACTERS.length} characters, variants, or teams...`
                }
                className="w-full pl-10 pr-9 py-2.5 bg-[#0D0F14] border border-[#2A2F3D] rounded-xs text-sm text-[#F5F0E6] placeholder:text-[#8B8376] focus:outline-none focus:border-[#E2B954]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B0A2] hover:text-[#F5F0E6]"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {isMobile ? (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#151821] border border-[#2A2F3D] rounded-xs text-xs font-mono-code uppercase text-[#F5F0E6]"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#E2B954]" />
                  <span>Filters &amp; Sort</span>
                  {activeFilterCount > 0 && (
                    <span className="px-1.5 py-0.5 bg-[#E2B954] text-[#0D0F14] font-semibold text-[10px] rounded-xs">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  <button
                    type="button"
                    onClick={() => setSelectedUniverse('all')}
                    className={`min-h-[38px] px-3 py-1.5 text-[11px] font-mono-code uppercase rounded-xs border shrink-0 ${
                      selectedUniverse === 'all'
                        ? 'bg-[#E2B954]/20 text-[#E2B954] border-[#E2B954]/60 font-semibold'
                        : 'bg-[#151821] text-[#B8B0A2] border-[#2A2F3D]'
                    }`}
                  >
                    All
                  </button>
                  {UNIVERSES.map((u) => {
                    const active = selectedUniverse === u.id;
                    return (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => setSelectedUniverse(active ? 'all' : u.id)}
                        className="min-h-[38px] px-3 py-1.5 text-[11px] font-mono-code uppercase rounded-xs border shrink-0 flex items-center gap-1.5"
                        style={{
                          backgroundColor: active ? `${u.color}22` : '#151821',
                          borderColor: active ? u.color : '#2A2F3D',
                          color: active ? '#F5F0E6' : '#B8B0A2',
                        }}
                      >
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: u.color }} />
                        {u.code}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 px-4 py-2.5 bg-[#151821] border border-[#2A2F3D] rounded-xs text-xs font-mono-code text-[#B8B0A2] shrink-0">
                <span className="text-[#E2B954] font-semibold tabular-nums">
                  {catalogMode === 'media' ? filteredMovies.length : filteredCharacters.length}
                </span>
                <span className="text-[#8B8376]">HANDBOOK ENTRIES</span>
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-[#E2B954] hover:text-[#ECC86E] uppercase ml-2"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Layout: Desktop Sticky Faceted Sidebar + A-Z Encyclopedia Bar & Archive Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className={!isMobile ? 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-start' : undefined}>
          {!isMobile && (
            <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-[#151821] border border-[#2A2F3D] border-t-2 border-t-[#E62429] p-5 clip-comic space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#2A2F3D]">
                <SlidersHorizontal className="w-4 h-4 text-[#E2B954]" />
                <span className="font-mono-code text-xs uppercase tracking-widest text-[#F5F0E6]">
                  HANDBOOK INDEX FILTERS
                </span>
              </div>
              {FilterPanel}
            </aside>
          )}

          <div className={!isMobile ? 'lg:col-span-9 space-y-5' : undefined}>
            {/* Desktop Encyclopedia A-Z Letter Index */}
            {!isMobile && (
              <div className="bg-[#151821] border border-[#2A2F3D] px-3 py-2 rounded-xs flex items-center gap-1 flex-wrap">
                <span className="text-[10px] font-mono-code text-[#8B8376] uppercase tracking-widest mr-1.5">
                  A–Z:
                </span>
                {ALPHABET.map((ltr) => {
                  const active = selectedLetter === ltr;
                  const enabled = ltr === 'ALL' || availableLetters.has(ltr);
                  return (
                    <button
                      key={ltr}
                      type="button"
                      disabled={!enabled}
                      onClick={() => setSelectedLetter(ltr)}
                      className={`px-2 py-1 text-[10px] font-mono-code rounded-xs transition-colors ${
                        active
                          ? 'bg-[#E2B954] text-[#0D0F14] font-semibold'
                          : enabled
                            ? 'text-[#B8B0A2] hover:text-[#F5F0E6] hover:bg-[#1D212D]'
                            : 'text-[#4B505E] cursor-not-allowed'
                      }`}
                    >
                      {ltr}
                    </button>
                  );
                })}
              </div>
            )}

            {catalogMode === 'characters' ? (
              filteredCharacters.length === 0 ? (
                <div className="bg-[#151821] border border-[#2A2F3D] clip-comic p-12 text-center space-y-3">
                  <p className="font-display text-3xl text-[#F5F0E6]">NO CHARACTERS FOUND</p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-4 py-2 bg-[#E2B954] hover:bg-[#ECC86E] text-[#0D0F14] font-semibold text-xs font-mono-code uppercase tracking-wider clip-comic"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    isMobile
                      ? 'grid grid-cols-2 gap-3'
                      : 'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4'
                  }
                >
                  {filteredCharacters.map((char) => (
                    <Link
                      key={char.id}
                      href={`/characters/${char.slug}`}
                      className="group bg-[#151821] border border-[#2A2F3D] hover:border-[#E2B954]/60 clip-comic overflow-hidden transition-transform hover:-translate-y-1 flex flex-col"
                    >
                      <div className="aspect-[3/4] bg-[#0D0F14] relative overflow-hidden">
                        <img
                          src={char.imageUrl}
                          alt={char.alias}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#151821] via-transparent to-transparent" />
                      </div>
                      <div className="p-3 space-y-1.5 flex-1 flex flex-col justify-between">
                        <div className="space-y-1">
                          <UniverseBadge universeId={char.universeId} size="xs" />
                          <h3 className="font-display text-xl leading-none text-[#F5F0E6] group-hover:text-[#E2B954] transition-colors truncate">
                            {char.alias}
                          </h3>
                          <p className="text-[11px] text-[#B8B0A2] truncate">{char.name}</p>
                        </div>
                        <p className="text-[10px] font-mono-code text-emerald-400 pt-1">
                          {char.movieIds.length} APPEARANCES
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )
            ) : filteredMovies.length === 0 ? (
              <div className="bg-[#151821] border border-[#2A2F3D] clip-comic p-12 text-center space-y-3">
                <p className="font-display text-3xl text-[#F5F0E6]">NO RECORDS FOUND</p>
                <p className="text-sm text-[#B8B0A2]">
                  No films or series match your current filter criteria.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 bg-[#E2B954] hover:bg-[#ECC86E] text-[#0D0F14] font-semibold text-xs font-mono-code uppercase tracking-wider clip-comic"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  isMobile
                    ? 'grid grid-cols-2 gap-3'
                    : 'grid grid-cols-2 md:grid-cols-3 gap-5'
                }
              >
                {filteredMovies.map((movie) => (
                  <ArchiveCard
                    key={movie.id}
                    item={movie}
                    isMobile={isMobile}
                    compact={isMobile}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet Filter Drawer */}
      {isMobile && (
        <Drawer.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 z-50 bg-[#080A0E]/80 backdrop-blur-xs" />
            <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] flex flex-col bg-[#151821] border-t border-[#2A2F3D] rounded-t-2xl outline-none">
              <div className="mx-auto mt-3 mb-2 h-1.5 w-12 rounded-full bg-[#3B4254]" />
              <div className="px-5 pb-3 border-b border-[#2A2F3D] flex items-center justify-between">
                <Drawer.Title className="font-display text-2xl text-[#F5F0E6]">
                  FILTER ARCHIVE
                </Drawer.Title>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="text-xs font-mono-code uppercase text-[#E2B954] font-semibold"
                >
                  Done ({catalogMode === 'media' ? filteredMovies.length : filteredCharacters.length})
                </button>
              </div>
              <div className="overflow-y-auto p-5 pb-10">{FilterPanel}</div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      )}
    </div>
  );
}
