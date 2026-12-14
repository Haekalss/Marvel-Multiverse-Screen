'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { Film, Search, Sparkles, User, Compass, X } from 'lucide-react';
import { CHARACTERS, MOVIES_AND_SERIES, UNIVERSES } from '@/data';
import { UniverseBadge } from '@/components/ui/UniverseBadge';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [open, onOpenChange]);

  if (!open) return null;

  const navigate = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-[#080A0E]/80 backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-2xl bg-[#151821] border border-[#2A2F3D] shadow-[0_25px_80px_rgba(0,0,0,0.85)] clip-comic overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Multiverse Archive Search" className="w-full">
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#2A2F3D] bg-[#0F1218]">
            <Search className="w-4 h-4 text-[#E2B954] shrink-0" />
            <Command.Input
              autoFocus
              placeholder="Search films, series, characters, or universe codes (e.g. Earth-616, Doom)..."
              className="w-full bg-transparent text-sm text-[#F5F0E6] placeholder:text-[#8B8376] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="p-1 text-[#B8B0A2] hover:text-[#F5F0E6] rounded"
              aria-label="Close search"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <Command.List className="max-h-[58vh] overflow-y-auto p-2 space-y-2">
            <Command.Empty className="py-10 text-center text-sm text-[#B8B0A2] font-mono-code">
              NO MULTIVERSE RECORDS MATCH THAT QUERY.
            </Command.Empty>

            <Command.Group heading="UNIVERSE PORTALS" className="px-2 py-1 text-[10px] font-mono-code tracking-widest text-[#8B8376]">
              {UNIVERSES.map((u) => (
                <Command.Item
                  key={u.id}
                  value={`${u.name} ${u.code}`}
                  onSelect={() => navigate(`/catalog?universe=${u.id}`)}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 mt-1 rounded-xs cursor-pointer text-sm text-[#F5F0E6] aria-selected:bg-[#E2B954]/15 aria-selected:text-[#E2B954] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Compass className="w-4 h-4 shrink-0" style={{ color: u.color }} />
                    <span className="font-medium">{u.name}</span>
                  </div>
                  <UniverseBadge universeId={u.id} size="xs" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="FILMS & SERIES" className="px-2 py-1 text-[10px] font-mono-code tracking-widest text-[#8B8376]">
              {MOVIES_AND_SERIES.map((m) => (
                <Command.Item
                  key={m.id}
                  value={`${m.title} ${m.releaseYear} ${m.universeId} ${m.phase ?? ''}`}
                  onSelect={() => navigate(`/movies/${m.slug}`)}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 mt-1 rounded-xs cursor-pointer text-sm text-[#F5F0E6] aria-selected:bg-[#E2B954]/15 aria-selected:text-[#E2B954] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Film className="w-4 h-4 text-[#E2B954] shrink-0" />
                    <span className="truncate font-medium">{m.title}</span>
                    <span className="text-xs font-mono-code text-[#B8B0A2]">{m.releaseYear}</span>
                  </div>
                  <UniverseBadge universeId={m.universeId} size="xs" />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="KEY CHARACTERS" className="px-2 py-1 text-[10px] font-mono-code tracking-widest text-[#8B8376]">
              {CHARACTERS.map((c) => (
                <Command.Item
                  key={c.id}
                  value={`${c.alias} ${c.name} ${c.universeId} ${c.affiliation.join(' ')}`}
                  onSelect={() => navigate(`/characters/${c.slug}`)}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 mt-1 rounded-xs cursor-pointer text-sm text-[#F5F0E6] aria-selected:bg-[#E2B954]/15 aria-selected:text-[#E2B954] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <User className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-medium truncate">{c.alias}</span>
                    <span className="text-xs text-[#B8B0A2] truncate">({c.name})</span>
                  </div>
                  <UniverseBadge universeId={c.universeId} size="xs" />
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between px-4 py-2 border-t border-[#2A2F3D] bg-[#0F1218] text-[11px] font-mono-code text-[#B8B0A2]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E2B954]" />
              MARVEL HANDBOOK INDEXER
            </span>
            <span>ESC TO CLOSE • ENTER TO OPEN</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
