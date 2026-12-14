export function TmdbLogo({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <img
      src="/tmdb-logo.svg"
      alt="The Movie Database (TMDB)"
      className={className}
    />
  );
}
