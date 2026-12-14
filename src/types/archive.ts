export type UniverseId = 'earth-616' | 'earth-10005' | 'sony-verse' | 'defenders-legacy';
export type ReleaseStatus = 'released' | 'upcoming' | 'in-production' | 'announced';

export interface Universe {
  id: UniverseId;
  name: string;
  code: string; // e.g., "EARTH-616"
  color: string;
  secondaryColor?: string;
  eraLabel?: string;
  description: string;
}

export interface CastCredit {
  actor: string;
  role: string;
}

export interface HistoryChapter {
  title: string;
  detail: string;
}

export interface MovieOrSeries {
  id: string;
  slug: string;
  title: string;
  type: 'movie' | 'series';
  universeId: UniverseId;
  releaseYear: number;
  releaseDate?: string;
  status: ReleaseStatus;
  phase?: string;
  posterUrl: string;
  backdropUrl?: string;
  tagline?: string;
  synopsis: string;
  isCrossover?: boolean;
  connectedMovieIds: string[]; // For crossover/incursion links
  characterIds: string[];
  timelineOrder: number; // Position on the Sacred Timeline
  seasons?: number;
  episodes?: number;
  rating?: number; // TMDB score 0-10
  popularity?: number; // TMDB popularity score
  voteCount?: number;
  runtime?: number; // minutes
  budget?: number; // USD
  revenue?: number; // USD box office
  genres?: string[];
  studios?: string[];
  networks?: string[];
  directorOrCreator?: string;
  writers?: string[];
  composer?: string;
  cast?: CastCredit[];
  incursionNote?: string;
  easterEggs?: string[];
  comicInspirations?: string[];
  productionTrivia?: string[];
  history?: HistoryChapter[];
}

export interface Character {
  id: string;
  slug: string;
  name: string;
  alias: string;
  universeId: UniverseId;
  reality?: string; // e.g., "Earth-616", "Earth-10005", "Earth-96283"
  species?: string; // e.g., "Human / Enhanced", "Mutant", "Asgardian"
  portrayedBy?: string; // Actor / Voice Actor
  firstComic?: string; // e.g., "Tales of Suspense #39 (1963)"
  creators?: string[];
  counterpartIds?: string[]; // Cross-universe variant IDs
  insiderTrivia?: string[];
  abilities?: string[]; // Key powers, weapons, or gadgets
  quote?: string;
  history?: HistoryChapter[];
  affiliation: string[];
  status: 'alive' | 'deceased' | 'unknown';
  imageUrl: string;
  bio: string;
  powerGrid: {
    intelligence: number; // 1-7
    strength: number;
    speed: number;
    durability: number;
    energy: number;
    fightingSkills: number;
  };
  movieIds: string[];
}
