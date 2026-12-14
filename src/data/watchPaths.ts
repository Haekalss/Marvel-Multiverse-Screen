export interface WatchPath {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  accentColor: string;
  targetTitle: string;
  movieIds: string[];
}

export const WATCH_PATHS: WatchPath[] = [
  {
    id: 'official-road-to-doomsday',
    badge: 'OFFICIAL MARVEL / DISNEY+ ORDER',
    title: 'Official Countdown to Avengers: Doomsday',
    subtitle:
      'Curated watch order spanning Fox X-Men roots, core Avengers milestones, TVA Multiverse mechanics, Thunderbolts*, and The Fantastic Four: First Steps.',
    accentColor: '#10B981',
    targetTitle: 'Avengers: Doomsday (Dec 16, 2026 • Asia)',
    movieIds: [
      'x-men-2000',
      'x2-x-men-united',
      'iron-man-2008',
      'captain-america-first-avenger',
      'the-avengers-2012',
      'avengers-age-of-ultron',
      'captain-america-civil-war',
      'thor-ragnarok',
      'avengers-infinity-war',
      'avengers-endgame',
      'loki-series',
      'shang-chi',
      'doctor-strange-mom',
      'black-panther-wakanda-forever-2022',
      'deadpool-and-wolverine',
      'captain-america-brave-new-world',
      'thunderbolts',
      'fantastic-four-first-steps',
    ],
  },
  {
    id: 'doomsday-express',
    badge: 'SHORTCUT • 5 ESSENTIAL PILLARS',
    title: 'Short on Time? 5-Title Express Guide',
    subtitle:
      'The fastest 5-title catch-up covering the Infinity Saga climax, TVA branching rules, Incursions, Fox-to-MCU crossover, and the Fantastic Four debut.',
    accentColor: '#E62429',
    targetTitle: 'Avengers: Doomsday (Fast Track)',
    movieIds: [
      'avengers-endgame',
      'loki-series',
      'doctor-strange-mom',
      'deadpool-and-wolverine',
      'fantastic-four-first-steps',
    ],
  },
  {
    id: 'spider-verse-marathon',
    badge: 'SPIDER-TOTEM MULTIVERSE',
    title: 'Spider-Verse & Web Convergence',
    subtitle:
      'Every theatrical Spider-Man chapter across Raimi, Webb, MCU, and animated Spider-Verse realities ahead of Beyond the Spider-Verse.',
    accentColor: '#9333EA',
    targetTitle: 'Spider-Man: Beyond the Spider-Verse (2027)',
    movieIds: [
      'spider-man-2002',
      'spider-man-2-2004',
      'spider-man-3-2007',
      'the-amazing-spider-man-2012',
      'the-amazing-spider-man-2-2014',
      'spider-man-homecoming',
      'spider-man-far-from-home-2019',
      'spider-man-into-the-spider-verse',
      'spider-man-no-way-home',
      'spider-man-across-the-spider-verse',
    ],
  },
  {
    id: 'mystic-vision-arc',
    badge: 'CHAOS MAGIC & SYNTHESIS',
    title: 'Wanda, Agatha & Vision Quest Arc',
    subtitle:
      'Trace the mystic Earth-616 storyline from Westview Hex and the Darkhold to Agatha All Along and Vision Quest.',
    accentColor: '#FB7185',
    targetTitle: 'Vision Quest (2026)',
    movieIds: [
      'avengers-age-of-ultron',
      'wandavision',
      'doctor-strange-mom',
      'agatha-all-along',
      'vision-quest',
    ],
  },
  {
    id: 'defenders-street',
    badge: 'NEW YORK STREET-LEVEL',
    title: 'The Defenders & Born Again Saga',
    subtitle:
      'Complete street-level watch order from the Netflix Defenders era through Matt Murdock and Wilson Fisk’s integration into Earth-616.',
    accentColor: '#F97316',
    targetTitle: 'Daredevil: Born Again',
    movieIds: [
      'daredevil-netflix',
      'jessica-jones-series',
      'luke-cage-series',
      'iron-fist-series',
      'the-defenders-series',
      'the-punisher-series',
      'hawkeye-series',
      'echo-series',
      'daredevil-born-again',
    ],
  },
];
