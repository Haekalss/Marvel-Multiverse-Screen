import { UNIVERSE_MAP, getStatusLabel } from '@/data';
import { ReleaseStatus, UniverseId } from '@/types/archive';

const LIGHT_UNIVERSE_BADGE: Record<UniverseId, { bg: string; text: string }> = {
  'earth-616': { bg: '#FEE2E2', text: '#991B1B' },
  'earth-10005': { bg: '#FEF3C7', text: '#92400E' },
  'sony-verse': { bg: '#F3E8FF', text: '#6B21A8' },
  'defenders-legacy': { bg: '#FFEDD5', text: '#9A3412' },
};

export function UniverseBadge({
  universeId,
  size = 'sm',
  surface = 'dark',
}: {
  universeId: UniverseId;
  size?: 'xs' | 'sm' | 'md';
  surface?: 'light' | 'dark';
}) {
  const universe = UNIVERSE_MAP[universeId];
  const sizeClasses =
    size === 'xs'
      ? 'px-2 py-0.5 text-[10px]'
      : size === 'md'
        ? 'px-3 py-1 text-xs'
        : 'px-2.5 py-0.5 text-[11px]';

  const lightColors = LIGHT_UNIVERSE_BADGE[universeId];

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono-code font-semibold tracking-wider uppercase clip-badge ${sizeClasses}`}
      style={
        surface === 'dark'
          ? {
              backgroundColor: `${universe.color}20`,
              color: universe.color === '#FACC15' ? '#FDE047' : universe.color,
              borderLeft: `3px solid ${universe.color}`,
            }
          : {
              backgroundColor: lightColors.bg,
              color: lightColors.text,
              borderLeft: `3px solid ${universe.color}`,
            }
      }
    >
      <span
        className="h-1.5 w-1.5 rounded-full shrink-0"
        style={{ backgroundColor: universe.color }}
      />
      {universe.code}
    </span>
  );
}

export function StatusBadge({
  status,
  surface = 'dark',
}: {
  status: ReleaseStatus;
  surface?: 'light' | 'dark';
}) {
  const label = getStatusLabel(status);
  const styles: Record<ReleaseStatus, string> =
    surface === 'dark'
      ? {
          released: 'bg-slate-800/80 text-slate-200 border-slate-600/50',
          upcoming: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/50',
          'in-production': 'bg-amber-500/15 text-amber-300 border-amber-500/40',
          announced: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
        }
      : {
          released: 'bg-stone-100 text-slate-700 border-stone-300',
          upcoming: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold',
          'in-production': 'bg-amber-50 text-amber-800 border-amber-300',
          announced: 'bg-purple-50 text-purple-800 border-purple-300',
        };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono-code font-semibold tracking-widest uppercase border rounded-xs ${styles[status]}`}
    >
      {status === 'upcoming' && (
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
      )}
      {label}
    </span>
  );
}
