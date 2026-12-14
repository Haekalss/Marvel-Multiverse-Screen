'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Drawer } from 'vaul';
import { Film, Search, User, X } from 'lucide-react';
import { CHARACTERS, MOVIES_AND_SERIES } from '@/data';
import { UniverseBadge } from '@/components/ui/UniverseBadge';

interface MobileSearchDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileSearchDrawer({ open, onOpenChange }: MobileSearchDrawerProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const movies = MOVIES_AND_SERIES.filter(
      (m) =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.universeId.toLowerCase().includes(q) ||
        String(m.releaseYear).includes(q)
    ).slice(0, 6);

    const characters = CHARACTERS.filter(
      (c) =>
        !q ||
        c.alias.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.universeId.toLowerCase().includes(q)
    ).slice(0, 5);

    return { movies, characters };
  }, [query]);

  const go = (href: string) => {
    onOpenChange(false);
    setQuery('');
    router.push(href);
  };

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-[#080A0E]/80 backdrop-blur-xs" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 flex flex-col max-h-[86vh] bg-[#151821] border-t border-[#2A2F3D] rounded-t-2xl outline-none">
          <div className="mx-auto mt-3 mb-2 h-1.5 w-12 rounded-full bg-[#3B4254]" />
          <Drawer.Title className="sr-only">Search Multiverse Archive</Drawer.Title>

          <div className="px-4 pb-3 border-b border-[#2A2F3D]">
            <div className="flex items-center gap-2.5 bg-[#0D0F14] border border-[#2A2F3D] px-3 py-2.5 rounded-lg">
              <Search className="w-4 h-4 text-[#E2B954] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search films, series, heroes..."
                className="w-full bg-transparent text-sm text-[#F5F0E6] placeholder:text-[#8B8376] focus:outline-none"
                autoFocus
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[#B8B0A2] hover:text-[#F5F0E6]"
                  aria-label="Clear query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="overflow-y-auto p-4 space-y-5 pb-8">
            <div>
              <h4 className="text-[11px] font-mono-code tracking-widest text-[#B8B0A2] mb-2">
                FILMS &amp; SERIES ({results.movies.length})
              </h4>
              <div className="space-y-2">
                {results.movies.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => go(`/movies/${m.slug}`)}
                    className="w-full flex items-center justify-between gap-3 p-2.5 bg-[#0D0F14] border border-[#2A2F3D] rounded-lg text-left active:scale-[0.99]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Film className="w-4 h-4 text-[#E2B954] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#F5F0E6] truncate">{m.title}</p>
                        <p className="text-[11px] font-mono-code text-[#B8B0A2]">{m.releaseYear}</p>
                      </div>
                    </div>
                    <UniverseBadge universeId={m.universeId} size="xs" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-mono-code tracking-widest text-[#B8B0A2] mb-2">
                CHARACTERS ({results.characters.length})
              </h4>
              <div className="space-y-2">
                {results.characters.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => go(`/characters/${c.slug}`)}
                    className="w-full flex items-center justify-between gap-3 p-2.5 bg-[#0D0F14] border border-[#2A2F3D] rounded-lg text-left active:scale-[0.99]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <User className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#F5F0E6] truncate">{c.alias}</p>
                        <p className="text-[11px] text-[#B8B0A2] truncate">{c.name}</p>
                      </div>
                    </div>
                    <UniverseBadge universeId={c.universeId} size="xs" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
