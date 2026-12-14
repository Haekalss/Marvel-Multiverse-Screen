'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  Bookmark,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  DollarSign,
  Eye,
  Film,
  GitMerge,
  Lightbulb,
  Music,
  PenTool,
  ScrollText,
  Sparkles,
  Star,
  Tv,
  Users,
} from 'lucide-react';
import { Character, MovieOrSeries, Universe } from '@/types/archive';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useTmdbPoster } from '@/hooks/useTmdbPoster';
import { useWatchProgress } from '@/context/WatchProgressContext';
import { useLanguage } from '@/context/LanguageContext';
import { StatusBadge, UniverseBadge } from '@/components/ui/UniverseBadge';

interface MovieDetailClientProps {
  movie: MovieOrSeries;
  universe: Universe;
  connectedMovies: MovieOrSeries[];
  characters: Character[];
}

function formatMoney(amount?: number): string {
  if (!amount || amount <= 0) return 'Undisclosed';
  if (amount >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  if (amount >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  return `$${amount.toLocaleString()}`;
}

export function MovieDetailClient({
  movie,
  universe,
  connectedMovies,
  characters,
}: MovieDetailClientProps) {
  const { isMobile } = useIsMobile();
  const { t } = useLanguage();
  const resolvedPoster = useTmdbPoster(movie.title, movie.releaseYear, movie.type, movie.posterUrl);
  const { isWatched, isInWatchlist, toggleWatched, toggleWatchlist } = useWatchProgress();
  const [mobileTab, setMobileTab] = useState<'info' | 'credits' | 'eggs' | 'connections'>('info');

  const watched = isWatched(movie.id);
  const saved = isInWatchlist(movie.id);
  const easterEggs = movie.easterEggs ?? [];

  const WatchActions = (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => toggleWatched(movie.id)}
        className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-code uppercase tracking-wider clip-comic border transition-colors ${
          watched
            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
            : 'bg-[#151821] hover:bg-[#1D212D] border-[#2A2F3D] text-[#F5F0E6]'
        }`}
      >
        {watched ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4" />}
        <span>{watched ? t('watched') : t('markWatched')}</span>
      </button>
      <button
        type="button"
        onClick={() => toggleWatchlist(movie.id)}
        className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono-code uppercase tracking-wider clip-comic border transition-colors ${
          saved
            ? 'bg-[#E2B954]/20 border-[#E2B954] text-[#E2B954]'
            : 'bg-[#151821] hover:bg-[#1D212D] border-[#2A2F3D] text-[#D6CFC2]'
        }`}
      >
        <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
        <span>{saved ? t('inWatchlist') : t('addWatchlist')}</span>
      </button>
    </div>
  );

  const InfoSection = (
    <div className="space-y-6">
      {WatchActions}

      <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl text-[#F5F0E6] tracking-wide">{t('synopsis')}</h2>
          {movie.genres && movie.genres.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {movie.genres.map((g) => (
                <span
                  key={g}
                  className="px-2 py-0.5 text-[10px] font-mono-code uppercase bg-[#0D0F14] border border-[#2A2F3D] text-[#D6CFC2] rounded-xs"
                >
                  {g}
                </span>
              ))}
            </div>
          )}
        </div>
        <p className="text-sm sm:text-base text-[#D6CFC2] leading-relaxed">{movie.synopsis}</p>
      </div>

      {movie.incursionNote && (
        <div className="bg-emerald-500/10 border border-emerald-500/35 p-4 clip-comic space-y-1.5">
          <p className="text-[11px] font-mono-code uppercase tracking-widest text-emerald-400 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            CONTINUITY &amp; MULTIVERSE SIGNIFICANCE
          </p>
          <p className="text-sm text-emerald-100 leading-relaxed">{movie.incursionNote}</p>
        </div>
      )}

      {/* Historical Chronicle & Production Legacy */}
      {movie.history && movie.history.length > 0 && (
        <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-2xl text-[#F5F0E6] flex items-center gap-2">
              <ScrollText className="w-5 h-5 text-[#E2B954]" />
              HISTORICAL CHRONICLE &amp; LEGACY
            </h3>
            <span className="text-[11px] font-mono-code text-[#E2B954]">
              {movie.history.length} CHAPTERS
            </span>
          </div>
          <div className="space-y-3.5">
            {movie.history.map((chapter, idx) => (
              <div
                key={idx}
                className="bg-[#0D0F14] border-l-2 border-[#E2B954]/80 pl-4 pr-3 py-3 rounded-xs space-y-1"
              >
                <p className="text-xs font-mono-code uppercase tracking-wider text-[#E2B954] font-semibold">
                  {String(idx + 1).padStart(2, '0')} • {chapter.title}
                </p>
                <p className="text-sm text-[#D6CFC2] leading-relaxed">{chapter.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Encyclopedic Production & Box Office Telemetry */}
      <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-4">
        <h3 className="font-display text-2xl text-[#F5F0E6]">PRODUCTION &amp; BOX OFFICE DOSSIER</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-[#0D0F14] border border-[#2A2F3D] p-3.5 rounded-xs">
            <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#E62429]" /> Release Date
            </p>
            <p className="mt-1 text-sm font-mono-code text-[#F5F0E6] font-semibold">
              {movie.releaseDate ?? movie.releaseYear}
            </p>
          </div>

          <div className="bg-[#0D0F14] border border-[#2A2F3D] p-3.5 rounded-xs">
            <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
              {movie.type === 'series' ? <Tv className="w-3 h-3 text-[#E2B954]" /> : <Film className="w-3 h-3 text-[#E2B954]" />}
              Format
            </p>
            <p className="mt-1 text-sm font-mono-code text-[#F5F0E6] font-semibold uppercase">
              {movie.type === 'series' && movie.seasons
                ? `${movie.seasons}S • ${movie.episodes} Episodes`
                : 'Feature Film'}
            </p>
          </div>

          {movie.runtime && (
            <div className="bg-[#0D0F14] border border-[#2A2F3D] p-3.5 rounded-xs">
              <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#E2B954]" /> Runtime
              </p>
              <p className="mt-1 text-sm font-mono-code text-[#F5F0E6] font-semibold">
                {`${movie.runtime} min${movie.type === 'series' ? ' / ep' : ''}`}
              </p>
            </div>
          )}

          {movie.budget && movie.budget > 0 ? (
            <div className="bg-[#0D0F14] border border-[#2A2F3D] p-3.5 rounded-xs">
              <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-[#E2B954]" /> Production Budget
              </p>
              <p className="mt-1 text-sm font-mono-code text-[#F5F0E6] font-semibold">{formatMoney(movie.budget)}</p>
            </div>
          ) : null}

          {movie.revenue && movie.revenue > 0 ? (
            <div className="bg-[#0D0F14] border border-[#2A2F3D] p-3.5 rounded-xs">
              <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
                <Award className="w-3 h-3 text-emerald-400" /> Worldwide Box Office
              </p>
              <p className="mt-1 text-sm font-mono-code text-emerald-300 font-semibold">
                {formatMoney(movie.revenue)}
                {movie.budget && movie.budget > 0 && (
                  <span className="ml-1.5 text-[11px] text-[#B8B0A2]">
                    ({(movie.revenue / movie.budget).toFixed(1)}x ROI)
                  </span>
                )}
              </p>
            </div>
          ) : null}

          <div className="bg-[#0D0F14] border border-[#2A2F3D] p-3.5 rounded-xs">
            <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
              <Star className="w-3 h-3 text-[#E2B954]" /> TMDB Audience Score
            </p>
            <p className="mt-1 text-sm font-mono-code text-[#E2B954] font-semibold">
              {movie.rating ? `${movie.rating.toFixed(1)} / 10 (${(movie.voteCount ?? 0).toLocaleString()} votes)` : 'Upcoming'}
            </p>
          </div>
        </div>

        {/* Key Filmmakers & Studios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#2A2F3D] text-xs">
          {movie.directorOrCreator && (
            <div className="flex items-start gap-2">
              <Film className="w-3.5 h-3.5 text-[#E2B954] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-code text-[#B8B0A2] uppercase block text-[10px]">
                  {movie.type === 'series' ? 'Creator / Showrunner' : 'Director'}
                </span>
                <span className="text-[#F5F0E6] font-medium">{movie.directorOrCreator}</span>
              </div>
            </div>
          )}
          {movie.writers && movie.writers.length > 0 && (
            <div className="flex items-start gap-2">
              <PenTool className="w-3.5 h-3.5 text-[#E2B954] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-code text-[#B8B0A2] uppercase block text-[10px]">
                  Writers / Screenplay
                </span>
                <span className="text-[#F5F0E6] font-medium">{movie.writers.join(', ')}</span>
              </div>
            </div>
          )}
          {movie.composer && (
            <div className="flex items-start gap-2">
              <Music className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-code text-[#B8B0A2] uppercase block text-[10px]">
                  Original Score Composer
                </span>
                <span className="text-[#F5F0E6] font-medium">{movie.composer}</span>
              </div>
            </div>
          )}
          {(movie.studios?.length || movie.networks?.length) && (
            <div className="flex items-start gap-2">
              <Building2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-code text-[#B8B0A2] uppercase block text-[10px]">
                  Studios &amp; Networks
                </span>
                <span className="text-[#F5F0E6] font-medium">
                  {[...(movie.networks ?? []), ...(movie.studios ?? [])].join(' • ')}
                </span>
              </div>
            </div>
          )}
        </div>
        {/* Comic Book Source Material */}
        {movie.comicInspirations && movie.comicInspirations.length > 0 && (
          <div className="pt-3 border-t border-[#2A2F3D] space-y-2">
            <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              COMIC BOOK SOURCE INSPIRATIONS
            </p>
            <div className="flex flex-wrap gap-2">
              {movie.comicInspirations.map((comic) => (
                <span
                  key={comic}
                  className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-400/30 text-xs font-mono-code text-emerald-200 rounded-xs"
                >
                  {comic}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const CastAndCharactersSection = (
    <div className="space-y-6">
      {/* Linked Character Dossiers */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#F5F0E6] flex items-center gap-2">
            <Users className="w-5 h-5 text-[#E2B954]" />
            CHARACTER DOSSIERS ({characters.length})
          </h2>
        </div>
        {characters.length === 0 ? (
          <p className="text-sm text-[#B8B0A2] bg-[#151821] border border-[#2A2F3D] p-4 rounded-xs">
            No character dossiers linked yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {characters.map((char) => (
              <Link
                key={char.id}
                href={`/characters/${char.slug}`}
                className="group flex items-center gap-3 p-2.5 bg-[#151821] hover:bg-[#1D212D] border border-[#2A2F3D] hover:border-[#E2B954]/50 clip-comic transition-colors"
              >
                <img
                  src={char.imageUrl}
                  alt={char.alias}
                  className="w-14 h-18 object-cover object-top rounded-xs shrink-0 border border-[#2A2F3D]"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <UniverseBadge universeId={char.universeId} size="xs" />
                  <p className="font-display text-lg leading-none text-[#F5F0E6] group-hover:text-[#E2B954] transition-colors truncate">
                    {char.alias}
                  </p>
                  <p className="text-[11px] text-[#B8B0A2] truncate">
                    {char.portrayedBy ?? char.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Full TMDB Cast Billing */}
      {movie.cast && movie.cast.length > 0 && (
        <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-3">
          <h3 className="font-display text-2xl text-[#F5F0E6]">BILLED CAST &amp; ROLES</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {movie.cast.map((c, i) => (
              <div
                key={`${c.actor}-${i}`}
                className="flex items-center justify-between gap-3 p-2.5 bg-[#0D0F14] border border-[#2A2F3D] rounded-xs"
              >
                <span className="font-semibold text-[#F5F0E6] truncate">{c.actor}</span>
                <span className="font-mono-code text-[11px] text-[#B8B0A2] truncate text-right">
                  {c.role || 'Cast'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const productionTrivia = movie.productionTrivia ?? [];

  const EasterEggsSection = (
    <div className="space-y-5">
      {productionTrivia.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl text-[#F5F0E6] flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[#E2B954]" />
              INSIDER PRODUCTION &amp; BEHIND-THE-SCENES FACTS
            </h2>
            <span className="text-xs font-mono-code text-[#E2B954]">{productionTrivia.length} ARCHIVED</span>
          </div>
          <div className="space-y-2.5">
            {productionTrivia.map((fact, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 bg-[#151821] border border-[#2A2F3D] border-l-2 border-l-[#E2B954] clip-comic"
              >
                <span className="px-2 py-0.5 bg-[#E2B954]/12 border border-[#E2B954]/35 text-[#E2B954] font-mono-code text-xs shrink-0">
                  BTS #{i + 1}
                </span>
                <p className="text-sm text-[#E8E0D0] leading-relaxed">{fact}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl text-[#F5F0E6] flex items-center gap-2">
            <Eye className="w-5 h-5 text-[#E2B954]" />
            EASTER EGGS &amp; POST-CREDITS SECRETS
          </h2>
          <span className="text-xs font-mono-code text-[#E2B954]">{easterEggs.length} VERIFIED</span>
        </div>
        {easterEggs.length === 0 ? (
          <div className="bg-[#151821] border border-[#2A2F3D] p-4 rounded-xs text-sm text-[#B8B0A2]">
            Direct narrative chapter in {universe.name}. Explore connected titles below to trace crossover threads.
          </div>
        ) : (
          <div className="space-y-2.5">
            {easterEggs.map((egg, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 bg-[#151821] border border-[#E2B954]/30 clip-comic"
              >
                <span className="px-2 py-0.5 bg-[#E2B954]/12 border border-[#E2B954]/40 text-[#E2B954] font-mono-code text-xs shrink-0">
                  #{i + 1}
                </span>
                <p className="text-sm text-[#E8E0D0] leading-relaxed">{egg}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const ConnectionsSection = (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl text-[#F5F0E6] flex items-center gap-2">
          <GitMerge className="w-5 h-5 text-emerald-400" />
          {t('connectedTitles')}
        </h2>
        <span className="text-xs font-mono-code text-[#B8B0A2]">{connectedMovies.length} LINKS</span>
      </div>
      {connectedMovies.length === 0 ? (
        <p className="text-sm text-[#B8B0A2] bg-[#151821] border border-[#2A2F3D] p-4 rounded-xs">
          Standalone entry in {universe.name}.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {connectedMovies.map((item) => (
            <Link
              key={item.id}
              href={`/movies/${item.slug}`}
              className="flex items-center gap-3 p-3 bg-[#151821] hover:bg-[#1D212D] border border-[#2A2F3D] hover:border-[#E2B954]/50 clip-comic transition-colors"
            >
              <img
                src={item.posterUrl}
                alt={item.title}
                className="w-12 h-16 object-cover rounded-xs shrink-0 border border-[#2A2F3D]"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <UniverseBadge universeId={item.universeId} size="xs" />
                <p className="font-display text-xl leading-none text-[#F5F0E6] truncate">{item.title}</p>
                <p className="text-[11px] font-mono-code text-[#B8B0A2]">{item.releaseYear}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen bg-[#0D0F14]">
        <div className="relative h-72 w-full overflow-hidden">
          <img
            src={movie.backdropUrl ?? resolvedPoster}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/55 to-black/40" />
          <Link
            href="/catalog"
            className="absolute top-3 left-3 min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/75 border border-white/15 rounded-xs text-xs font-mono-code text-white backdrop-blur-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Catalog
          </Link>
          <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <UniverseBadge universeId={movie.universeId} size="xs" surface="dark" />
              <StatusBadge status={movie.status} surface="dark" />
            </div>
            <h1 className="font-display text-4xl leading-none text-white">{movie.title}</h1>
            {movie.tagline && (
              <p className="text-xs italic text-slate-300">&ldquo;{movie.tagline}&rdquo;</p>
            )}
          </div>
        </div>

        <div className="sticky top-14 z-30 bg-[#0D0F14]/95 backdrop-blur-md border-y border-[#2A2F3D] px-3 py-2 grid grid-cols-4 gap-1.5">
          {(
            [
              { id: 'info', label: 'Dossier' },
              { id: 'credits', label: `Cast (${characters.length})` },
              { id: 'eggs', label: `Eggs (${easterEggs.length})` },
              { id: 'connections', label: `Links (${connectedMovies.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              className={`min-h-[44px] py-2 text-[10px] font-mono-code uppercase tracking-wider rounded-xs border ${
                mobileTab === tab.id
                  ? 'bg-[#E2B954] text-[#0D0F14] border-[#E2B954] font-semibold'
                  : 'bg-[#151821] text-[#B8B0A2] border-[#2A2F3D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-4">
          {mobileTab === 'info' && InfoSection}
          {mobileTab === 'credits' && CastAndCharactersSection}
          {mobileTab === 'eggs' && EasterEggsSection}
          {mobileTab === 'connections' && ConnectionsSection}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0F14] bg-tva-grid min-h-screen">
      <div className="relative h-64 w-full overflow-hidden border-b border-[#2A2F3D]">
        <img
          src={movie.backdropUrl ?? resolvedPoster}
          alt=""
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/60 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 h-full relative flex items-start pt-6">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#0D0F14]/85 hover:bg-[#151821] border border-[#2A2F3D] rounded-xs text-xs font-mono-code uppercase tracking-wider text-[#F5F0E6] hover:text-[#E2B954] backdrop-blur-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('backCatalog')}
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-32 pb-16 relative z-10">
        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-4 sticky top-24 space-y-4">
            <div
              className="relative bg-[#151821] border border-[#2A2F3D] clip-comic-lg overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.85)]"
              style={{ borderTopWidth: '3px', borderTopColor: universe.color }}
            >
              <img
                src={resolvedPoster}
                alt={movie.title}
                className="w-full aspect-[5/7] object-cover"
              />
            </div>

            <div className="bg-[#151821] border border-[#2A2F3D] border-l-2 border-l-[#E62429] p-4 clip-comic space-y-2">
              <p className="text-[10px] font-mono-code uppercase tracking-widest text-[#B8B0A2]">
                Origin Universe
              </p>
              <p className="font-display text-2xl text-[#F5F0E6] leading-none">{universe.name}</p>
              <p className="text-xs text-[#B8B0A2] leading-relaxed">{universe.description}</p>
            </div>
          </div>

          <div className="col-span-8 pt-10 space-y-8">
            <div className="space-y-2.5 pb-6 border-b border-[#2A2F3D]">
              <div className="flex flex-wrap items-center gap-2.5">
                <UniverseBadge universeId={movie.universeId} size="md" />
                <StatusBadge status={movie.status} />
                {movie.phase && (
                  <span className="px-2.5 py-0.5 text-[11px] font-mono-code uppercase bg-[#151821] border border-[#2A2F3D] text-[#F5F0E6] rounded-xs">
                    {movie.phase}
                  </span>
                )}
                {movie.isCrossover && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-mono-code uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 rounded-xs">
                    <GitMerge className="w-3.5 h-3.5" />
                    MULTIVERSE CROSSOVER
                  </span>
                )}
              </div>
              <h1 className="font-display text-6xl leading-[0.95] text-[#F5F0E6]">{movie.title}</h1>
              {movie.tagline && (
                <p className="text-base italic text-[#B8B0A2]">&ldquo;{movie.tagline}&rdquo;</p>
              )}
            </div>

            {InfoSection}
            {EasterEggsSection}
            {ConnectionsSection}
            {CastAndCharactersSection}
          </div>
        </div>
      </div>
    </div>
  );
}
