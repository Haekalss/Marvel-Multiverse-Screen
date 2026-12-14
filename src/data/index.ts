import { UNIVERSES, UNIVERSE_MAP } from './universes';
import { MOVIES_AND_SERIES } from './movies';
import { CHARACTERS } from './characters';
import { Character, MovieOrSeries, ReleaseStatus, Universe, UniverseId } from '@/types/archive';

export { UNIVERSES, UNIVERSE_MAP, MOVIES_AND_SERIES, CHARACTERS };

export function getAllMovies(): MovieOrSeries[] {
  return [...MOVIES_AND_SERIES].sort((a, b) => {
    if (a.releaseYear !== b.releaseYear) return a.releaseYear - b.releaseYear;
    if (a.releaseDate && b.releaseDate) return a.releaseDate.localeCompare(b.releaseDate);
    return a.timelineOrder - b.timelineOrder;
  });
}

export function getMovieBySlug(slug: string): MovieOrSeries | undefined {
  return MOVIES_AND_SERIES.find((m) => m.slug === slug);
}

export function getMovieById(id: string): MovieOrSeries | undefined {
  return MOVIES_AND_SERIES.find((m) => m.id === id);
}

export function getMoviesByUniverse(universeId: UniverseId): MovieOrSeries[] {
  return MOVIES_AND_SERIES.filter((m) => m.universeId === universeId).sort(
    (a, b) => a.timelineOrder - b.timelineOrder
  );
}

export function getConnectedMovies(movie: MovieOrSeries): MovieOrSeries[] {
  return movie.connectedMovieIds
    .map((id) => getMovieById(id))
    .filter((item): item is MovieOrSeries => Boolean(item));
}

export function getCharactersForMovie(movie: MovieOrSeries): Character[] {
  return movie.characterIds
    .map((id) => CHARACTERS.find((c) => c.id === id))
    .filter((char): char is Character => Boolean(char));
}

export function getAllCharacters(): Character[] {
  return CHARACTERS;
}

export function getCharacterBySlug(slug: string): Character | undefined {
  return CHARACTERS.find((c) => c.slug === slug);
}

export function getMoviesForCharacter(character: Character): MovieOrSeries[] {
  return character.movieIds
    .map((id) => getMovieById(id))
    .filter((item): item is MovieOrSeries => Boolean(item))
    .sort((a, b) => a.releaseYear - b.releaseYear || a.timelineOrder - b.timelineOrder);
}

export function getCharacterCounterparts(character: Character): Character[] {
  return (character.counterpartIds ?? [])
    .map((id) => CHARACTERS.find((c) => c.id === id))
    .filter((c): c is Character => Boolean(c));
}

export function getUniverseById(id: UniverseId): Universe {
  return UNIVERSE_MAP[id];
}

export function getStatusLabel(status: ReleaseStatus): string {
  switch (status) {
    case 'released':
      return 'RELEASED';
    case 'upcoming':
      return 'UPCOMING';
    case 'in-production':
      return 'IN PRODUCTION';
    case 'announced':
      return 'ANNOUNCED';
  }
}
