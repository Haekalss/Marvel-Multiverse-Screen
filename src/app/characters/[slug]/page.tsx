import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  CHARACTERS,
  getCharacterBySlug,
  getCharacterCounterparts,
  getMoviesForCharacter,
  getUniverseById,
} from '@/data';
import { CharacterDetailClient } from '@/components/detail/CharacterDetailClient';

export function generateStaticParams() {
  return CHARACTERS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);
  if (!character) return { title: 'Not Found | Marvel Multiverse Screen Archive' };
  return {
    title: `${character.alias} (${character.name}) | Marvel Multiverse Screen Archive`,
    description: character.bio,
  };
}

export default async function CharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);
  if (!character) notFound();

  const universe = getUniverseById(character.universeId);
  const filmography = getMoviesForCharacter(character);
  const counterparts = getCharacterCounterparts(character);

  return (
    <CharacterDetailClient
      character={character}
      universe={universe}
      filmography={filmography}
      counterparts={counterparts}
    />
  );
}
