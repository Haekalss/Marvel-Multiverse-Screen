import type { Metadata } from 'next';
import { WatchGuideClient } from '@/components/watch-guide/WatchGuideClient';

export const metadata: Metadata = {
  title: 'Multiverse Watch Guide | Marvel Multiverse Screen Archive',
  description:
    'Interactive Marvel watch order checklist and personal watchlist to prepare for Avengers: Doomsday, Beyond the Spider-Verse, and Secret Wars.',
};

export default function WatchGuidePage() {
  return <WatchGuideClient />;
}
