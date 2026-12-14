'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Dna,
  Film,
  GitMerge,
  Globe,
  Lightbulb,
  Quote,
  ScrollText,
  Shield,
  Sparkles,
  UserCheck,
  Zap,
} from 'lucide-react';
import { Character, MovieOrSeries, Universe } from '@/types/archive';
import { useIsMobile } from '@/hooks/useIsMobile';
import { StatusBadge, UniverseBadge } from '@/components/ui/UniverseBadge';

interface CharacterDetailClientProps {
  character: Character;
  universe: Universe;
  filmography: MovieOrSeries[];
  counterparts?: Character[];
}

const POWER_LABELS: { key: keyof Character['powerGrid']; label: string }[] = [
  { key: 'intelligence', label: 'Intelligence' },
  { key: 'strength', label: 'Strength' },
  { key: 'speed', label: 'Speed' },
  { key: 'durability', label: 'Durability' },
  { key: 'energy', label: 'Energy Projection' },
  { key: 'fightingSkills', label: 'Fighting Skills' },
];

export function CharacterDetailClient({
  character,
  universe,
  filmography,
  counterparts = [],
}: CharacterDetailClientProps) {
  const { isMobile } = useIsMobile();
  const [mobileTab, setMobileTab] = useState<'dossier' | 'power' | 'filmography'>('dossier');

  const statusColor =
    character.status === 'alive'
      ? 'text-emerald-300 border-emerald-500/40 bg-emerald-500/15'
      : character.status === 'deceased'
        ? 'text-rose-300 border-rose-500/40 bg-rose-500/15'
        : 'text-amber-300 border-amber-500/40 bg-amber-500/15';

  const firstAppearance = filmography[0];
  const powerTotal = Object.values(character.powerGrid).reduce((a, b) => a + b, 0);

  const DossierSection = (
    <div className="space-y-5">
      {character.quote && (
        <blockquote className="bg-[#151821] border-l-4 border-[#E62429] border-y border-r border-y-[#2A2F3D] border-r-[#2A2F3D] p-4 clip-comic flex items-start gap-3">
          <Quote className="w-5 h-5 text-[#E2B954] shrink-0 mt-0.5" />
          <p className="text-sm sm:text-base italic text-[#F5F0E6] leading-relaxed">
            &ldquo;{character.quote}&rdquo;
          </p>
        </blockquote>
      )}

      <div className="bg-[#151821] bg-halftone border border-[#2A2F3D] p-5 clip-comic space-y-3">
        <h2 className="font-display text-2xl text-[#F5F0E6]">ENCYCLOPEDIC BIOGRAPHY</h2>
        <p className="text-sm sm:text-base text-[#D6CFC2] leading-relaxed">{character.bio}</p>
      </div>

      {/* Historical Chronicle & Evolution */}
      {character.history && character.history.length > 0 && (
        <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-4">
          <h3 className="text-xs font-mono-code uppercase tracking-widest text-[#E2B954] flex items-center gap-1.5">
            <ScrollText className="w-3.5 h-3.5" />
            HISTORICAL CHRONICLE &amp; CHARACTER EVOLUTION
          </h3>
          <div className="space-y-3.5">
            {character.history.map((chapter, idx) => (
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

      {/* Encyclopedia Classification Facts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#151821] border border-[#2A2F3D] p-3.5 rounded-xs">
          <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
            <Globe className="w-3 h-3 text-emerald-400" /> Reality
          </p>
          <p className="mt-1 text-xs font-mono-code text-[#F5F0E6] font-semibold">
            {character.reality ?? universe.code}
          </p>
        </div>
        <div className="bg-[#151821] border border-[#2A2F3D] p-3.5 rounded-xs">
          <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
            <Dna className="w-3 h-3 text-purple-400" /> Species / Origin
          </p>
          <p className="mt-1 text-xs font-mono-code text-[#F5F0E6] font-semibold">
            {character.species ?? 'Enhanced'}
          </p>
        </div>
        <div className="bg-[#151821] border border-[#2A2F3D] p-3.5 rounded-xs">
          <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
            <UserCheck className="w-3 h-3 text-[#E2B954]" /> Portrayed By
          </p>
          <p className="mt-1 text-xs font-mono-code text-[#F5F0E6] font-semibold truncate">
            {character.portrayedBy ?? 'Ensemble'}
          </p>
        </div>
        <div className="bg-[#151821] border border-[#2A2F3D] p-3.5 rounded-xs">
          <p className="text-[10px] font-mono-code text-[#B8B0A2] uppercase flex items-center gap-1">
            <Film className="w-3 h-3 text-[#E62429]" /> First Debut
          </p>
          {firstAppearance ? (
            <Link
              href={`/movies/${firstAppearance.slug}`}
              className="mt-1 block text-xs font-mono-code text-[#E2B954] hover:underline truncate"
            >
              {firstAppearance.title} ({firstAppearance.releaseYear})
            </Link>
          ) : (
            <p className="mt-1 text-xs font-mono-code text-[#B8B0A2]">—</p>
          )}
        </div>
      </div>

      {/* Signature Powers, Weapons & Gear */}
      {character.abilities && character.abilities.length > 0 && (
        <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-3">
          <h3 className="text-xs font-mono-code uppercase tracking-widest text-[#B8B0A2] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#E2B954]" />
            POWERS, ABILITIES &amp; SIGNATURE GEAR
          </h3>
          <div className="flex flex-wrap gap-2">
            {character.abilities.map((ab) => (
              <span
                key={ab}
                className="px-3 py-1 bg-[#E2B954]/10 border border-[#E2B954]/30 text-xs font-mono-code text-[#F3D88C] rounded-xs"
              >
                {ab}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Comic Book Origins & Creators */}
      {(character.firstComic || (character.creators && character.creators.length > 0)) && (
        <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-2.5">
          <h3 className="text-xs font-mono-code uppercase tracking-widest text-[#B8B0A2] flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            COMIC BOOK ORIGINS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {character.firstComic && (
              <div className="bg-[#0D0F14] border border-[#2A2F3D] p-3 rounded-xs">
                <span className="font-mono-code text-[#B8B0A2] uppercase text-[10px] block">
                  First Comic Appearance
                </span>
                <span className="text-[#F5F0E6] font-semibold mt-0.5 block">{character.firstComic}</span>
              </div>
            )}
            {character.creators && character.creators.length > 0 && (
              <div className="bg-[#0D0F14] border border-[#2A2F3D] p-3 rounded-xs">
                <span className="font-mono-code text-[#B8B0A2] uppercase text-[10px] block">
                  Created By
                </span>
                <span className="text-[#F5F0E6] font-semibold mt-0.5 block">
                  {character.creators.join(', ')}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Insider Trivia & Behind the Scenes */}
      {character.insiderTrivia && character.insiderTrivia.length > 0 && (
        <div className="bg-[#151821] border border-[#E2B954]/35 p-5 clip-comic space-y-3">
          <h3 className="text-xs font-mono-code uppercase tracking-widest text-[#E2B954] flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5" />
            EDITORIAL NOTES &amp; BEHIND-THE-SCENES FACTS
          </h3>
          <ul className="space-y-2">
            {character.insiderTrivia.map((fact, idx) => (
              <li key={idx} className="text-sm text-[#E8E0D0] leading-relaxed flex items-start gap-2.5">
                <span className="font-mono-code text-[11px] text-[#E2B954] mt-0.5 shrink-0">
                  [{String(idx + 1).padStart(2, '0')}]
                </span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Cross-Universe Variants & Counterparts */}
      {counterparts.length > 0 && (
        <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-3">
          <h3 className="text-xs font-mono-code uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
            <GitMerge className="w-3.5 h-3.5" />
            CROSS-UNIVERSE VARIANTS &amp; COUNTERPARTS ({counterparts.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {counterparts.map((variant) => (
              <Link
                key={variant.id}
                href={`/characters/${variant.slug}`}
                className="flex items-center gap-3 p-2.5 bg-[#0D0F14] hover:bg-[#1D212D] border border-[#2A2F3D] hover:border-emerald-400/40 rounded-xs transition-colors"
              >
                <img
                  src={variant.imageUrl}
                  alt={variant.alias}
                  className="w-12 h-16 object-cover object-top rounded-xs shrink-0 border border-[#2A2F3D]"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <UniverseBadge universeId={variant.universeId} size="xs" />
                  <p className="font-display text-lg leading-none text-[#F5F0E6] truncate">
                    {variant.alias}
                  </p>
                  <p className="text-[11px] font-mono-code text-[#B8B0A2] truncate">
                    {variant.reality ?? variant.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Team Affiliations */}
      <div className="bg-[#151821] border border-[#2A2F3D] p-5 clip-comic space-y-3">
        <h3 className="text-xs font-mono-code uppercase tracking-widest text-[#B8B0A2] flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-[#E62429]" />
          TEAM &amp; FACTION AFFILIATIONS
        </h3>
        <div className="flex flex-wrap gap-2">
          {character.affiliation.map((team) => (
            <span
              key={team}
              className="px-3 py-1 bg-[#0D0F14] border border-[#2A2F3D] text-xs font-mono-code text-[#D6CFC2] rounded-xs"
            >
              {team}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const PowerGridSection = (
    <div className="bg-[#151821] bg-halftone border border-[#2A2F3D] p-5 sm:p-6 clip-comic space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl sm:text-3xl text-[#F5F0E6] flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#E2B954]" />
          OFFICIAL MARVEL POWER GRID
        </h2>
        <span className="text-[11px] font-mono-code text-[#E2B954]">
          TOTAL RATING: {powerTotal} / 42
        </span>
      </div>

      <div className="space-y-3.5">
        {POWER_LABELS.map(({ key, label }) => {
          const val = character.powerGrid[key];
          const pct = (val / 7) * 100;
          return (
            <div key={key} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono-code">
                <span className="uppercase tracking-wider text-[#D6CFC2]">{label}</span>
                <span className="text-[#F5F0E6] font-semibold">{val} / 7</span>
              </div>
              <div className="h-3 bg-[#0D0F14] border border-[#2A2F3D] rounded-xs overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="h-full"
                  style={{
                    background: `linear-gradient(90deg, ${universe.color}, #E2B954)`,
                  }}
                />
                <div className="absolute inset-0 grid grid-cols-7 pointer-events-none">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="border-r border-[#0D0F14]/75 last:border-r-0" />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const FilmographySection = (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl sm:text-3xl text-[#F5F0E6] flex items-center gap-2">
          <Film className="w-5 h-5 text-[#E2B954]" />
          COMPLETE SCREEN FILMOGRAPHY
        </h2>
        <span className="text-xs font-mono-code text-[#B8B0A2]">{filmography.length} APPEARANCES</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filmography.map((movie) => (
          <Link
            key={movie.id}
            href={`/movies/${movie.slug}`}
            className="flex items-center gap-3 p-3 bg-[#151821] hover:bg-[#1D212D] border border-[#2A2F3D] hover:border-[#E2B954]/50 clip-comic transition-colors"
          >
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-12 h-16 object-cover rounded-xs shrink-0 border border-[#2A2F3D]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <UniverseBadge universeId={movie.universeId} size="xs" />
                <StatusBadge status={movie.status} />
              </div>
              <p className="font-display text-xl leading-none text-[#F5F0E6] truncate">{movie.title}</p>
              <p className="text-[11px] font-mono-code text-[#B8B0A2]">
                {movie.releaseYear} • {movie.phase ?? movie.type.toUpperCase()}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div className="min-h-screen bg-[#0D0F14]">
        <div className="relative h-72 w-full overflow-hidden">
          <img
            src={character.imageUrl}
            alt={character.alias}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/45 to-black/40" />
          <Link
            href="/catalog?tab=characters"
            className="absolute top-3 left-3 min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/75 border border-white/15 rounded-xs text-xs font-mono-code text-white backdrop-blur-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Characters
          </Link>
          <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
            <div className="flex items-center gap-2">
              <UniverseBadge universeId={character.universeId} size="xs" surface="dark" />
              <span className={`px-2 py-0.5 text-[10px] font-mono-code uppercase border rounded-xs ${statusColor}`}>
                {character.status}
              </span>
            </div>
            <h1 className="font-display text-4xl leading-none text-white">{character.alias}</h1>
            <p className="text-xs font-mono-code text-slate-300">
              {character.name} • {character.portrayedBy ?? ''}
            </p>
          </div>
        </div>

        <div className="sticky top-14 z-30 bg-[#0D0F14]/95 backdrop-blur-md border-y border-[#2A2F3D] px-3 py-2 grid grid-cols-3 gap-1.5">
          {(
            [
              { id: 'dossier', label: 'Dossier' },
              { id: 'power', label: 'Power Grid' },
              { id: 'filmography', label: `Films (${filmography.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              className={`min-h-[44px] py-2 text-[11px] font-mono-code uppercase tracking-wider rounded-xs border ${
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
          {mobileTab === 'dossier' && DossierSection}
          {mobileTab === 'power' && PowerGridSection}
          {mobileTab === 'filmography' && FilmographySection}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0F14] bg-tva-grid min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Link
          href="/catalog?tab=characters"
          className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#B8B0A2] hover:text-[#E2B954] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Character Encyclopedia
        </Link>

        <div className="grid grid-cols-12 gap-10 items-start">
          <div className="col-span-4 sticky top-24 space-y-4">
            <div
              className="bg-[#151821] border border-[#2A2F3D] clip-comic-lg overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.7)]"
              style={{ borderTopWidth: '3px', borderTopColor: universe.color }}
            >
              <img
                src={character.imageUrl}
                alt={character.alias}
                className="w-full aspect-[3/4] object-cover object-top"
              />
            </div>

            <div className="bg-[#151821] border border-[#2A2F3D] border-l-2 border-l-[#E62429] p-4 clip-comic space-y-2.5 text-xs font-mono-code">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#B8B0A2]">REAL NAME</span>
                <span className="text-[#F5F0E6] text-right font-semibold">{character.name}</span>
              </div>
              {character.portrayedBy && (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#B8B0A2]">PORTRAYED BY</span>
                  <span className="text-[#F5F0E6] text-right font-semibold">{character.portrayedBy}</span>
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#B8B0A2]">REALITY</span>
                <span className="text-emerald-400 text-right font-semibold">{character.reality ?? universe.code}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#B8B0A2]">STATUS</span>
                <span className={`px-2 py-0.5 uppercase border rounded-xs ${statusColor}`}>
                  {character.status}
                </span>
              </div>
            </div>
          </div>

          <div className="col-span-8 space-y-8">
            <div className="space-y-2 pb-6 border-b border-[#2A2F3D]">
              <UniverseBadge universeId={character.universeId} size="md" />
              <h1 className="font-display text-6xl leading-none text-[#F5F0E6]">{character.alias}</h1>
              <p className="text-sm font-mono-code text-[#B8B0A2] uppercase tracking-widest">
                {character.name} • {universe.name}
              </p>
            </div>

            {DossierSection}
            {PowerGridSection}
            {FilmographySection}
          </div>
        </div>
      </div>
    </div>
  );
}
