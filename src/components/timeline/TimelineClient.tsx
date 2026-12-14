'use client';

import { getAllMovies } from '@/data';
import { useIsMobile } from '@/hooks/useIsMobile';
import { DesktopTimeline } from './DesktopTimeline';
import { MobileTimeline } from './MobileTimeline';

export function TimelineClient() {
  const { isMobile, hasMounted } = useIsMobile();
  const movies = getAllMovies();

  if (!hasMounted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-tva-grid">
        <p className="font-mono-code text-xs uppercase tracking-widest text-slate-400">
          CALIBRATING SACRED TIMELINE...
        </p>
      </div>
    );
  }

  return isMobile ? <MobileTimeline movies={movies} /> : <DesktopTimeline movies={movies} />;
}
