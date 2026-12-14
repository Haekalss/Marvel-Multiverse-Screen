'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Maximize2,
  Tv,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MovieOrSeries, UniverseId } from '@/types/archive';
import { UNIVERSES, UNIVERSE_MAP } from '@/data';
import { StatusBadge, UniverseBadge } from '@/components/ui/UniverseBadge';

interface DesktopTimelineProps {
  movies: MovieOrSeries[];
}

const LANE_Y: Record<UniverseId, number> = {
  'earth-10005': 125,
  'earth-616': 305,
  'sony-verse': 485,
  'defenders-legacy': 615,
};

const SUB_TRACK_Y: Record<string, number> = {
  'loki-series': 215,
  'what-if-series': 215,
  'wandavision': 390,
  'agatha-all-along': 390,
  'vision-quest': 390,
  'spider-man-into-the-spider-verse': 545,
  'spider-man-across-the-spider-verse': 545,
  'spider-man-beyond-the-spider-verse': 545,
};

const CONVERGENCE_HUBS = new Set([
  'the-avengers-2012',
  'the-defenders-series',
  'avengers-infinity-war',
  'avengers-endgame',
  'spider-man-no-way-home',
  'avengers-doomsday',
  'avengers-secret-wars',
]);

const TIMELINE_ARCS: { from: string; to: string; color: string }[] = [
  { from: 'iron-man-2008', to: 'the-avengers-2012', color: '#E62429' },
  { from: 'thor-2011', to: 'the-avengers-2012', color: '#E62429' },
  { from: 'captain-america-first-avenger', to: 'the-avengers-2012', color: '#E62429' },
  { from: 'daredevil-netflix', to: 'the-defenders-series', color: '#F97316' },
  { from: 'jessica-jones-series', to: 'the-defenders-series', color: '#F97316' },
  { from: 'luke-cage-series', to: 'the-defenders-series', color: '#F97316' },
  { from: 'iron-fist-series', to: 'the-defenders-series', color: '#F97316' },
  { from: 'the-defenders-series', to: 'daredevil-born-again', color: '#F97316' },
  { from: 'avengers-endgame', to: 'loki-series', color: '#10B981' },
  { from: 'loki-series', to: 'what-if-series', color: '#10B981' },
  { from: 'loki-series', to: 'deadpool-and-wolverine', color: '#10B981' },
  { from: 'avengers-endgame', to: 'wandavision', color: '#FB7185' },
  { from: 'wandavision', to: 'doctor-strange-mom', color: '#FB7185' },
  { from: 'wandavision', to: 'agatha-all-along', color: '#FB7185' },
  { from: 'agatha-all-along', to: 'vision-quest', color: '#FB7185' },
  { from: 'vision-quest', to: 'avengers-doomsday', color: '#10B981' },
  { from: 'spider-man-2002', to: 'spider-man-no-way-home', color: '#9333EA' },
  { from: 'the-amazing-spider-man-2012', to: 'spider-man-no-way-home', color: '#06B6D4' },
  { from: 'spider-man-no-way-home', to: 'spider-man-brand-new-day', color: '#E62429' },
  { from: 'spider-man-brand-new-day', to: 'avengers-secret-wars', color: '#E62429' },
  { from: 'x-men-days-of-future-past', to: 'deadpool-2016', color: '#FACC15' },
  { from: 'the-marvels-2023', to: 'deadpool-and-wolverine', color: '#FACC15' },
  { from: 'deadpool-and-wolverine', to: 'avengers-doomsday', color: '#FACC15' },
  { from: 'spider-man-into-the-spider-verse', to: 'spider-man-across-the-spider-verse', color: '#9333EA' },
  { from: 'spider-man-across-the-spider-verse', to: 'spider-man-beyond-the-spider-verse', color: '#9333EA' },
];

const MIN_ZOOM = 0.45;
const MAX_ZOOM = 1.75;

export function DesktopTimeline({ movies }: DesktopTimelineProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [zoomDisplay, setZoomDisplay] = useState(95);
  const [isDragging, setIsDragging] = useState(false);

  // Framer Motion GPU-composited spring camera
  const rawX = useMotionValue(40);
  const rawY = useMotionValue(24);
  const rawZoom = useMotionValue(0.95);

  const springX = useSpring(rawX, { stiffness: 170, damping: 28, mass: 0.6 });
  const springY = useSpring(rawY, { stiffness: 170, damping: 28, mass: 0.6 });
  const springZoom = useSpring(rawZoom, { stiffness: 200, damping: 30 });

  // Subtle mouse-driven 3D cosmic parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const farStarsX = useTransform(smoothMouseX, [-1, 1], [-16, 16]);
  const farStarsY = useTransform(smoothMouseY, [-1, 1], [-10, 10]);
  const midNebulaX = useTransform(smoothMouseX, [-1, 1], [-36, 36]);
  const midNebulaY = useTransform(smoothMouseY, [-1, 1], [-24, 24]);

  const dragRef = useRef({ active: false, moved: false, sx: 0, sy: 0, ox: 0, oy: 0 });

  const colSpacing = 148;
  const startX = 180;
  const lastNodeX = startX + Math.max(0, movies.length - 1) * colSpacing;
  const canvasWidth = lastNodeX + 420;
  const canvasHeight = 720;

  const nodes = useMemo(() => {
    return movies.map((movie, idx) => {
      const x = startX + idx * colSpacing;
      const y = SUB_TRACK_Y[movie.slug] ?? LANE_Y[movie.universeId];
      const isHub = CONVERGENCE_HUBS.has(movie.slug);
      return { movie, x, y, isHub, idx };
    });
  }, [movies]);

  const nodeMap = useMemo(() => {
    const map = new Map<string, (typeof nodes)[number]>();
    for (const n of nodes) map.set(n.movie.slug, n);
    return map;
  }, [nodes]);

  const selectedNode = selectedSlug ? nodeMap.get(selectedSlug) ?? null : null;

  const yearMarkers = useMemo(() => {
    const seen = new Set<number>();
    const list: { year: number; x: number }[] = [];
    for (const n of nodes) {
      if (!seen.has(n.movie.releaseYear)) {
        seen.add(n.movie.releaseYear);
        list.push({ year: n.movie.releaseYear, x: n.x });
      }
    }
    return list;
  }, [nodes]);

  const doomsdayNode = nodeMap.get('avengers-doomsday');
  const secretWarsNode = nodeMap.get('avengers-secret-wars');

  const clampPanX = useCallback(
    (x: number, z: number) => {
      const vw = viewportRef.current?.clientWidth ?? 1280;
      const maxX = 100;
      const minX = Math.min(maxX, vw - (lastNodeX + 220) * z);
      return Math.min(maxX, Math.max(minX, x));
    },
    [lastNodeX]
  );

  const zoomAtPoint = useCallback(
    (nextZoomRaw: number, clientX?: number, clientY?: number) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = clientX !== undefined ? clientX - rect.left : rect.width / 2;
      const py = clientY !== undefined ? clientY - rect.top : rect.height / 2;

      const curZ = rawZoom.get();
      const nextZ = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoomRaw));
      const ratio = nextZ / curZ;

      const nextX = px - (px - rawX.get()) * ratio;
      const nextY = py - (py - rawY.get()) * ratio;

      rawX.set(clampPanX(nextX, nextZ));
      rawY.set(Math.min(200, Math.max(-280, nextY)));
      rawZoom.set(nextZ);
      setZoomDisplay(Math.round(nextZ * 100));
    },
    [clampPanX, rawX, rawY, rawZoom]
  );

  const resetCamera = useCallback(() => {
    rawX.set(40);
    rawY.set(24);
    rawZoom.set(0.95);
    setZoomDisplay(95);
  }, [rawX, rawY, rawZoom]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const factor = e.deltaY > 0 ? 0.9 : 1.1;
        zoomAtPoint(rawZoom.get() * factor, e.clientX, e.clientY);
      } else {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        const current = rawX.get();
        const nextX = clampPanX(current - delta * 1.1, rawZoom.get());
        if (nextX !== current) {
          rawX.set(nextX);
        }
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [clampPanX, rawX, rawZoom, zoomAtPoint]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button, [data-popover], [data-node]')) return;
    setIsDragging(true);
    dragRef.current = {
      active: true,
      moved: false,
      sx: e.clientX,
      sy: e.clientY,
      ox: rawX.get(),
      oy: rawY.get(),
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
      mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    }

    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.sx;
    const dy = e.clientY - dragRef.current.sy;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    rawX.set(clampPanX(dragRef.current.ox + dx, rawZoom.get()));
    rawY.set(Math.min(200, Math.max(-280, dragRef.current.oy + dy)));
  };

  const onPointerUp = () => {
    // Click on empty canvas (not a drag) closes the popover automatically
    if (dragRef.current.active && !dragRef.current.moved) {
      setSelectedSlug(null);
    }
    dragRef.current.active = false;
    setIsDragging(false);
  };

  const makeCleanCurve = (x1: number, y1: number, x2: number, y2: number) => {
    const dx = Math.abs(x2 - x1);
    const c = Math.min(dx * 0.45, 160);
    return `M ${x1} ${y1} C ${x1 + c} ${y1}, ${x2 - c} ${y2}, ${x2} ${y2}`;
  };

  const lastX = lastNodeX + 120;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#040409] select-none">
      {/* Parallax Layer 1: Far Deep-Space Stars */}
      <motion.div
        style={{ x: farStarsX, y: farStarsY }}
        className="pointer-events-none absolute -inset-16 bg-cosmic-stars opacity-85"
      />

      {/* Parallax Layer 2: Cosmic Nebula */}
      <motion.div
        style={{ x: midNebulaX, y: midNebulaY }}
        className="pointer-events-none absolute -inset-24 opacity-40"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse at 22% 42%, rgba(230,36,41,0.22), transparent 45%), radial-gradient(ellipse at 75% 35%, rgba(16,185,129,0.24), transparent 44%), radial-gradient(ellipse at 50% 78%, rgba(147,51,234,0.2), transparent 45%)',
          }}
        />
      </motion.div>

      {/* Ultra-Minimal Floating Back Button (Top-Left Only) */}
      <Link
        href="/"
        className="fixed top-4 left-4 z-40 inline-flex items-center gap-2 px-3.5 py-2 bg-[#0D0D14]/90 hover:bg-[#16161F] border border-white/15 rounded-xs text-xs font-mono-code text-white backdrop-blur-md transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-[#E62429]" />
        <span>HOME</span>
      </Link>

      {/* Ultra-Minimal Floating Zoom Controls (Bottom-Right Only) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-1 bg-[#0D0D14]/90 border border-white/15 p-1 rounded-xs backdrop-blur-md">
        <button
          type="button"
          onClick={() => zoomAtPoint(rawZoom.get() - 0.15)}
          className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xs"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <span className="px-2 text-xs font-mono-code text-emerald-400 min-w-[52px] text-center">
          {zoomDisplay}%
        </span>
        <button
          type="button"
          onClick={() => zoomAtPoint(rawZoom.get() + 0.15)}
          className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xs"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={resetCamera}
          className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xs border-l border-white/10"
          title="Reset View"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* 100% Full-Screen Interactive Timeline Viewport */}
      <div
        ref={viewportRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={`w-full h-full relative overflow-hidden ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        {/* Lightweight Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-20 bg-gradient-to-r from-[#040409] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-20 bg-gradient-to-l from-[#040409] to-transparent" />

        <motion.div
          style={{
            x: springX,
            y: springY,
            scale: springZoom,
            transformOrigin: '0 0',
            width: `${canvasWidth}px`,
            height: `${canvasHeight}px`,
          }}
          className="relative"
        >
          <svg
            width={canvasWidth}
            height={canvasHeight}
            viewBox={`0 0 ${canvasWidth} ${canvasHeight}`}
            className="overflow-visible"
          >
            {/* Vertical Year Guide Markers */}
            {yearMarkers.map((ym) => (
              <g key={ym.year} opacity={0.25}>
                <line
                  x1={ym.x}
                  y1={36}
                  x2={ym.x}
                  y2={canvasHeight - 20}
                  stroke="#94A3B8"
                  strokeWidth={1}
                  strokeDasharray="3 8"
                />
                <text
                  x={ym.x}
                  y={24}
                  textAnchor="middle"
                  className="fill-slate-400 font-mono-code text-[11px] font-semibold"
                >
                  {ym.year}
                </text>
              </g>
            ))}

            {/* Sacred Timeline Main Rails */}
            {UNIVERSES.map((u) => {
              const y = LANE_Y[u.id];
              const d =
                u.id === 'earth-10005' && doomsdayNode
                  ? `M -400 ${y} L ${doomsdayNode.x - 160} ${y} C ${doomsdayNode.x - 60} ${y}, ${doomsdayNode.x - 60} ${LANE_Y['earth-616']}, ${doomsdayNode.x} ${LANE_Y['earth-616']} L ${lastX + 800} ${LANE_Y['earth-616']}`
                  : `M -400 ${y} L ${lastX + 800} ${y}`;

              return (
                <g key={`rail-${u.id}`}>
                  <path d={d} fill="none" stroke={u.color} strokeOpacity={0.2} strokeWidth={9} />
                  <path d={d} fill="none" stroke={u.color} strokeWidth={2.5} />
                </g>
              );
            })}

            {/* Nexus & Convergence Arcs (Highlight consistently ONLY on clicked node) */}
            {TIMELINE_ARCS.map((arc) => {
              const from = nodeMap.get(arc.from);
              const to = nodeMap.get(arc.to);
              if (!from || !to) return null;

              const isHighlighted =
                selectedSlug !== null &&
                (selectedSlug === arc.from || selectedSlug === arc.to);
              const d = makeCleanCurve(from.x, from.y, to.x, to.y);

              return (
                <path
                  key={`${arc.from}->${arc.to}`}
                  d={d}
                  fill="none"
                  stroke={arc.color}
                  strokeWidth={isHighlighted ? 3.8 : 1.6}
                  strokeDasharray={isHighlighted ? 'none' : '5 5'}
                  strokeOpacity={isHighlighted ? 1 : selectedSlug ? 0.18 : 0.5}
                />
              );
            })}

            {/* Convergence Zone */}
            {doomsdayNode && secretWarsNode && (
              <g>
                <rect
                  x={doomsdayNode.x - 55}
                  y={LANE_Y['earth-616'] - 70}
                  width={secretWarsNode.x - doomsdayNode.x + 110}
                  height={140}
                  rx={16}
                  fill="rgba(16, 185, 129, 0.08)"
                  stroke="rgba(16, 185, 129, 0.45)"
                  strokeDasharray="6 6"
                />
                <text
                  x={(doomsdayNode.x + secretWarsNode.x) / 2}
                  y={LANE_Y['earth-616'] - 82}
                  textAnchor="middle"
                  className="fill-emerald-400 font-mono-code text-[11px] tracking-widest uppercase"
                >
                  DOOMSDAY &amp; SECRET WARS CONVERGENCE
                </text>
              </g>
            )}

            {/* All Movie & Series Nodes (Click-Only Interaction!) */}
            {nodes.map(({ movie, x, y, isHub, idx }) => {
              const universe = UNIVERSE_MAP[movie.universeId];
              const isSelected = selectedSlug === movie.slug;
              const color =
                movie.slug === 'avengers-doomsday' || movie.slug === 'avengers-secret-wars'
                  ? '#10B981'
                  : universe.color;
              const labelBelow = idx % 2 === 1;

              return (
                <g
                  key={movie.id}
                  data-node="true"
                  transform={`translate(${x}, ${y})`}
                  style={{ cursor: 'pointer' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSlug((prev) => (prev === movie.slug ? null : movie.slug));
                  }}
                >
                  {isHub && (
                    <circle
                      r={18}
                      fill={color}
                      fillOpacity={0.12}
                      stroke={color}
                      strokeOpacity={0.5}
                      strokeWidth={1.5}
                    />
                  )}
                  {isSelected && (
                    <circle
                      r={16}
                      fill={color}
                      fillOpacity={0.22}
                      stroke="#FFFFFF"
                      strokeWidth={2}
                    />
                  )}
                  <circle
                    r={isHub ? 11 : isSelected ? 10 : 7}
                    fill="#040409"
                    stroke={color}
                    strokeWidth={isHub ? 3 : 2.2}
                  />
                  <circle r={isHub ? 4.5 : 3} fill={isSelected ? '#FFFFFF' : color} />

                  <text
                    y={labelBelow ? 24 : -15}
                    textAnchor="middle"
                    className="fill-white font-display text-[13px] tracking-wide"
                  >
                    {movie.title.length > 17 ? `${movie.title.slice(0, 15)}…` : movie.title}
                  </text>
                  <text
                    y={labelBelow ? 36 : -28}
                    textAnchor="middle"
                    className="fill-slate-400 font-mono-code text-[9px] uppercase"
                  >
                    {movie.releaseYear} • {movie.type === 'series' ? 'TV' : 'FILM'}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Anchored Click Popover Card right next to the clicked node */}
          {selectedNode && (
            <div
              data-popover="true"
              onClick={(e) => e.stopPropagation()}
              style={{
                left: `${selectedNode.x}px`,
                top: `${selectedNode.y > 340 ? selectedNode.y - 215 : selectedNode.y + 26}px`,
                transform: 'translateX(-50%)',
              }}
              className="absolute z-50 w-80 bg-[#12121B]/95 bg-halftone border border-white/25 clip-comic p-4 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setSelectedSlug(null)}
                aria-label="Close"
                className="absolute top-2.5 right-2.5 p-1 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex gap-3">
                <img
                  src={selectedNode.movie.posterUrl}
                  alt={selectedNode.movie.title}
                  className="w-16 h-24 object-cover rounded-xs shrink-0 border border-white/15"
                />
                <div className="min-w-0 flex-1 space-y-1.5 pr-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <UniverseBadge universeId={selectedNode.movie.universeId} size="xs" surface="dark" />
                    <StatusBadge status={selectedNode.movie.status} surface="dark" />
                  </div>
                  <h3 className="font-display text-2xl leading-none text-white">
                    {selectedNode.movie.title}
                  </h3>
                  <p className="text-[11px] font-mono-code text-slate-400 flex items-center gap-1">
                    {selectedNode.movie.type === 'series' ? (
                      <Tv className="w-3 h-3 text-[#E62429]" />
                    ) : (
                      <Film className="w-3 h-3 text-[#E62429]" />
                    )}
                    {selectedNode.movie.type === 'series' && selectedNode.movie.seasons
                      ? `${selectedNode.movie.seasons}S • ${selectedNode.movie.episodes} EP • ${selectedNode.movie.releaseYear}`
                      : `${selectedNode.movie.releaseDate ?? selectedNode.movie.releaseYear}`}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-300 leading-relaxed line-clamp-3">
                {selectedNode.movie.incursionNote ?? selectedNode.movie.synopsis}
              </p>

              <Link
                href={`/movies/${selectedNode.movie.slug}`}
                className="mt-3 w-full inline-flex items-center justify-center gap-1.5 py-2 bg-[#E62429] hover:bg-red-600 text-white text-xs font-mono-code uppercase tracking-wider clip-comic transition-colors"
              >
                <span>Open Full Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
