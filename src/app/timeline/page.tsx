import type { Metadata } from 'next';
import { TimelineClient } from '@/components/timeline/TimelineClient';

export const metadata: Metadata = {
  title: 'Sacred Timeline | Marvel Multiverse Screen Archive',
  description:
    'Interactive branching timeline mapping how MCU, Fox X-Men, Sony Spider-Verse, and Defenders converge toward Avengers: Doomsday and Secret Wars.',
};

export default function TimelinePage() {
  return <TimelineClient />;
}
