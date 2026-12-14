import { Universe, UniverseId } from '@/types/archive';

export const UNIVERSES: Universe[] = [
  {
    id: 'earth-616',
    name: 'MCU Sacred Timeline',
    code: 'EARTH-616',
    color: '#E62429',
    secondaryColor: '#F87171',
    eraLabel: 'Phase 1 – Phase 6',
    description:
      'The primary Marvel Cinematic Universe reality overseen by the TVA, spanning the Infinity Saga through the Multiverse Saga’s collision course with Doctor Doom.',
  },
  {
    id: 'earth-10005',
    name: 'Fox X-Men Universe',
    code: 'EARTH-10005',
    color: '#FACC15',
    secondaryColor: '#2563EB',
    eraLabel: 'Mutant Legacy & Deadpool',
    description:
      'The 20th Century Fox mutant continuity anchored by Wolverine, Charles Xavier, and Deadpool—now tethered directly to Earth-616 via Temporal Anchor Beings.',
  },
  {
    id: 'sony-verse',
    name: 'Sony Spider-Verse',
    code: 'SONY-VERSE',
    color: '#9333EA',
    secondaryColor: '#06B6D4',
    eraLabel: 'Raimi, Webb, SSU & Spider-Society',
    description:
      'The sprawling web of Spider-Totem realities encompassing Tobey Maguire’s trilogy, Andrew Garfield’s duology, Venom’s Earth, and Miguel O’Hara’s animated Spider-Society.',
  },
  {
    id: 'defenders-legacy',
    name: 'Defenders & Legacy',
    code: 'DEFENDERS-LEGACY',
    color: '#F97316',
    secondaryColor: '#DC2626',
    eraLabel: 'Street-Level & Daywalker',
    description:
      'Gritty street-level vigilantes of Hell’s Kitchen and classic standalone pioneers like Blade—now reintegrated into the Sacred Timeline.',
  },
];

export const UNIVERSE_MAP: Record<UniverseId, Universe> = UNIVERSES.reduce(
  (acc, universe) => {
    acc[universe.id] = universe;
    return acc;
  },
  {} as Record<UniverseId, Universe>
);
