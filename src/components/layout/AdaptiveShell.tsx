'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CheckSquare, Compass, Film, GitBranch, Home, Search } from 'lucide-react';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useLanguage } from '@/context/LanguageContext';
import { CommandPalette } from '@/components/search/CommandPalette';
import { MobileSearchDrawer } from '@/components/search/MobileSearchDrawer';
import { MarvelLogo } from '@/components/ui/MarvelLogo';
import { TmdbLogo } from '@/components/ui/TmdbLogo';

export function AdaptiveShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isMobile, hasMounted } = useIsMobile();
  const { t } = useLanguage();
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { href: '/', label: t('navHome'), mobileLabel: t('navHome'), icon: Home },
    { href: '/watch-guide', label: t('navGuide'), mobileLabel: 'Guide', icon: CheckSquare },
    { href: '/timeline', label: t('navTimeline'), mobileLabel: 'Timeline', icon: GitBranch },
    { href: '/catalog', label: t('navCatalog'), mobileLabel: t('navCatalog'), icon: Film },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const isTimelinePage = pathname.startsWith('/timeline');

  if (isTimelinePage) {
    return (
      <div className="min-h-screen bg-[#07070B] text-slate-100">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0D0F14] text-[#F5F0E6]">
      {/* Desktop Top Navbar */}
      {(!hasMounted || !isMobile) && (
        <header className="sticky top-0 z-40 h-16 border-b border-[#2A2F3D] bg-[#0F1218]/95 backdrop-blur-md">
          <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 group shrink-0">
              <MarvelLogo className="h-8 w-auto shadow-sm" />
              <div className="hidden xl:flex flex-col border-l-2 border-[#E62429] pl-3">
                <span className="font-display text-lg leading-none tracking-wider text-[#F5F0E6] group-hover:text-[#E2B954] transition-colors">
                  MULTIVERSE ARCHIVE
                </span>
                <span className="text-[10px] font-mono-code tracking-widest text-[#B8B0A2]">
                  SCREEN ENCYCLOPEDIA • VOL. IV
                </span>
              </div>
            </Link>

            <nav className="flex items-center gap-1" aria-label="Primary">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 px-3.5 py-2 text-xs font-mono-code uppercase tracking-wider transition-colors rounded-xs border ${
                      active
                        ? 'bg-[#E2B954]/12 text-[#E2B954] border-[#E2B954]/60'
                        : 'text-[#B8B0A2] border-transparent hover:text-[#F5F0E6] hover:bg-[#1B1F2B]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>
      )}

      {/* Mobile Compact Header */}
      {hasMounted && isMobile && (
        <header className="sticky top-0 z-40 h-14 border-b border-[#2A2F3D] bg-[#0F1218]/95 backdrop-blur-md px-4 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2">
            <MarvelLogo className="h-6 w-auto" />
            <span className="font-display text-base tracking-wider text-[#F5F0E6]">
              ENCYCLOPEDIA
            </span>
          </Link>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono-code text-[#E2B954]">
            <Compass className="w-3.5 h-3.5" />
            VOL. IV
          </span>
        </header>
      )}

      {/* Main Content */}
      <main className={`flex-1 ${hasMounted && isMobile ? 'pb-24' : ''}`}>
        {children}
      </main>

      {/* Mobile Minimal TMDB Attribution */}
      {hasMounted && isMobile && (
        <div className="border-t border-[#2A2F3D] bg-[#0A0C10] px-4 pt-4 pb-24">
          <a
            href="https://www.themoviedb.org"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 text-[10px] text-[#8B8376]"
          >
            <TmdbLogo className="h-3.5 w-auto shrink-0 opacity-80" />
            <span>Uses the TMDB API (not endorsed or certified by TMDB).</span>
          </a>
        </div>
      )}

      {/* Desktop Minimal Footer */}
      {(!hasMounted || !isMobile) && (
        <footer className="border-t border-[#2A2F3D] bg-[#0A0C10] py-5 mt-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#8B8376]">
            <div className="flex items-center gap-3">
              <MarvelLogo className="h-4 w-auto opacity-90" />
              <span className="font-mono-code tracking-wider uppercase text-[#B8B0A2]">
                Multiverse Screen Encyclopedia
              </span>
            </div>

            <a
              href="https://www.themoviedb.org"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-[#F5F0E6] transition-colors"
            >
              <TmdbLogo className="h-3.5 w-auto shrink-0 opacity-80" />
              <span>Data via TMDB API (not endorsed or certified by TMDB).</span>
            </a>
          </div>
        </footer>
      )}

      {/* Mobile Fixed Bottom Navigation Bar */}
      {hasMounted && isMobile && (
        <nav
          aria-label="Mobile Navigation"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#2A2F3D] bg-[#0F1218]/95 backdrop-blur-lg px-2 py-1.5"
          style={{ paddingBottom: 'calc(0.375rem + env(safe-area-inset-bottom, 0px))' }}
        >
          <div className="grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-h-[44px] flex flex-col items-center justify-center gap-1 py-1.5 rounded-md transition-colors ${
                    active ? 'text-[#E2B954] bg-[#E2B954]/12' : 'text-[#B8B0A2]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-mono-code uppercase tracking-wider truncate max-w-full">
                    {item.mobileLabel}
                  </span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 py-1.5 rounded-md transition-colors ${
                searchOpen ? 'text-[#E2B954] bg-[#E2B954]/12' : 'text-[#B8B0A2]'
              }`}
            >
              <Search className="w-5 h-5" />
              <span className="text-[10px] font-mono-code uppercase tracking-wider">
                {t('navSearch')}
              </span>
            </button>
          </div>
        </nav>
      )}

      {/* Adaptive Search Overlay */}
      {hasMounted && isMobile ? (
        <MobileSearchDrawer open={searchOpen} onOpenChange={setSearchOpen} />
      ) : (
        <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
      )}
    </div>
  );
}
