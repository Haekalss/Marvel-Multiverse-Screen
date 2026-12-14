import { Suspense } from 'react';
import type { Metadata } from 'next';
import { CatalogClient } from '@/components/catalog/CatalogClient';

export const metadata: Metadata = {
  title: 'Multiverse Catalog | Marvel Multiverse Screen Archive',
  description:
    'Filterable archive of Marvel films and series across MCU Earth-616, Fox Earth-10005, Sony Spider-Verse, and Defenders Legacy.',
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center bg-tva-grid">
          <p className="font-mono-code text-xs uppercase tracking-widest text-[#B8B0A2]">
            LOADING MULTIVERSE CATALOG...
          </p>
        </div>
      }
    >
      <CatalogClient />
    </Suspense>
  );
}
