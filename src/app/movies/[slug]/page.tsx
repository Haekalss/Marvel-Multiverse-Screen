import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  MOVIES_AND_SERIES,
  getCharactersForMovie,
  getConnectedMovies,
  getMovieBySlug,
  getUniverseById,
} from '@/data';
import { MovieDetailClient } from '@/components/detail/MovieDetailClient';

export function generateStaticParams() {
  return MOVIES_AND_SERIES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const movie = getMovieBySlug(slug);
  if (!movie) return { title: 'Not Found | Marvel Multiverse Screen Archive' };
  return {
    title: `${movie.title} (${movie.releaseYear}) | Marvel Multiverse Screen Archive`,
    description: movie.synopsis,
  };
}

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const movie = getMovieBySlug(slug);
  if (!movie) notFound();

  const universe = getUniverseById(movie.universeId);
  const connectedMovies = getConnectedMovies(movie);
  const characters = getCharactersForMovie(movie);

  return (
    <MovieDetailClient
      movie={movie}
      universe={universe}
      connectedMovies={connectedMovies}
      characters={characters}
    />
  );
}
