'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import { GitMerge, Film, Star, Tv } from 'lucide-react';
import { MovieOrSeries } from '@/types/archive';
import { UNIVERSE_MAP } from '@/data';
import { useTmdbPoster } from '@/hooks/useTmdbPoster';
import { StatusBadge, UniverseBadge } from './UniverseBadge';

interface ArchiveCardProps {
  item: MovieOrSeries;
  isMobile?: boolean;
  compact?: boolean;
}

export function ArchiveCard({ item, isMobile = false, compact = false }: ArchiveCardProps) {
  const universe = UNIVERSE_MAP[item.universeId];
  const resolvedPoster = useTmdbPoster(item.title, item.releaseYear, item.type, item.posterUrl);
  const isDoomsdayTrack =
    item.slug === 'avengers-doomsday' || item.slug === 'avengers-secret-wars';
  const accentColor = isDoomsdayTrack ? '#10B981' : universe.color;
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Desktop 3D tilt motion values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const foilX = useTransform(smoothX, [0, 1], [0, 100]);
  const foilY = useTransform(smoothY, [0, 1], [0, 100]);
  const foilBackground = useMotionTemplate`radial-gradient(circle at ${foilX}% ${foilY}%, rgba(255,255,255,0.42), ${accentColor}38 35%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Lightweight GPU-only Mobile Card
  if (isMobile) {
    return (
      <Link href={`/movies/${item.slug}`} className="block group">
        <motion.article
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className="relative bg-[#151821] bg-halftone border border-[#2A2F3D] overflow-hidden clip-comic flex flex-col h-full"
          style={{
            borderTopColor: accentColor,
            borderTopWidth: '2px',
          }}
        >
          <div className="relative aspect-[5/7] w-full overflow-hidden bg-[#0D0F14] border-b border-[#2A2F3D]">
            <img
              src={resolvedPoster}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151821] via-transparent to-transparent opacity-80" />
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              <UniverseBadge universeId={item.universeId} size="xs" />
            </div>
            {item.isCrossover && (
              <span
                title="Multiverse Crossover"
                className="absolute top-2 right-2 p-1 rounded-xs bg-black/70 border border-emerald-400/50 text-emerald-400"
              >
                <GitMerge className="w-3 h-3" />
              </span>
            )}
          </div>

          <div className={compact ? 'p-2.5 flex-1 flex flex-col justify-between gap-1.5' : 'p-3 flex-1 flex flex-col justify-between gap-2'}>
            <div>
              <div className="flex items-center justify-between gap-1 text-[10px] font-mono-code text-[#B8B0A2] mb-1">
                <span>{item.releaseYear}</span>
                <span className="uppercase">
                  {item.type === 'series' && item.seasons
                    ? `${item.seasons}S • ${item.episodes} EP`
                    : item.type}
                </span>
              </div>
              <h3 className="font-display text-lg leading-tight text-[#F5F0E6] line-clamp-2 tracking-wide">
                {item.title}
              </h3>
            </div>
            <div className="pt-1">
              <StatusBadge status={item.status} />
            </div>
          </div>
        </motion.article>
      </Link>
    );
  }

  // Desktop 3D Tilt & Holographic Foil Card
  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <Link href={`/movies/${item.slug}`} className="block h-full group focus:outline-none">
        <motion.article
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: isHovered ? rotateX : 0,
            rotateY: isHovered ? rotateY : 0,
            transformStyle: 'preserve-3d',
          }}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className="relative h-full bg-[#151821] bg-halftone border border-[#2A2F3D] hover:border-[#E2B954]/60 clip-comic overflow-hidden flex flex-col transition-colors duration-300"
        >
          {/* Active Universe / Doomsday top & hover edge */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-20"
            style={{
              opacity: isHovered ? 1 : 0,
              boxShadow: `inset 0 0 0 1.5px ${accentColor}, 0 0 28px ${accentColor}30`,
            }}
          />

          {/* Holographic Foil Sheen */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-10 mix-blend-screen transition-opacity duration-300"
            style={{
              opacity: isHovered ? 0.38 : 0,
              background: foilBackground,
            }}
          />

          <div className="relative aspect-[5/7] w-full overflow-hidden bg-[#0D0F14] border-b border-[#2A2F3D]">
            <motion.img
              src={resolvedPoster}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151821] via-transparent to-black/30" />

            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
              <UniverseBadge universeId={item.universeId} size="xs" />
            </div>

            {typeof item.rating === 'number' && item.rating > 0 && (
              <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-xs bg-black/80 border border-amber-400/40 text-amber-300 text-[11px] font-mono-code font-semibold">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{item.rating.toFixed(1)}</span>
              </div>
            )}

            {item.isCrossover && (
              <div className="absolute bottom-11 right-3 z-10 flex items-center gap-1 px-2 py-0.5 rounded-xs bg-black/75 border border-emerald-400/50 text-emerald-300 text-[10px] font-mono-code">
                <GitMerge className="w-3 h-3" />
                <span>CROSSOVER</span>
              </div>
            )}

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-code text-slate-300 z-10">
              <span className="inline-flex items-center gap-1 bg-black/65 px-2 py-0.5 rounded-xs border border-white/10">
                {item.type === 'series' ? <Tv className="w-3 h-3" /> : <Film className="w-3 h-3" />}
                {item.type === 'series' && item.seasons
                  ? `SERIES • ${item.seasons}S / ${item.episodes} EP`
                  : item.type.toUpperCase()}
              </span>
              <span className="bg-black/65 px-2 py-0.5 rounded-xs border border-white/10">
                {item.releaseYear}
              </span>
            </div>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between gap-3 relative z-10">
            <div>
              {item.phase && (
                <p className="text-[11px] font-mono-code uppercase tracking-widest text-[#B8B0A2] mb-1">
                  {item.phase}
                </p>
              )}
              <h3 className="font-display text-2xl leading-none text-[#F5F0E6] group-hover:text-[#E2B954] transition-colors">
                {item.title}
              </h3>
              <p className="mt-2 text-xs text-[#B8B0A2] line-clamp-2 leading-relaxed">
                {item.synopsis}
              </p>
            </div>

            <div className="pt-2 border-t border-[#2A2F3D] flex items-center justify-between gap-2">
              <StatusBadge status={item.status} />
              <span
                className="text-[11px] font-mono-code tracking-wider uppercase transition-transform duration-200 group-hover:translate-x-0.5"
                style={{ color: accentColor }}
              >
                OPEN FILE →
              </span>
            </div>
          </div>
        </motion.article>
      </Link>
    </div>
  );
}
