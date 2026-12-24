export function BrandVideo({ label }: { label: string }) {
  return (
    <video
      className="hero-video"
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
      poster="/media/film-poster.jpg"
      aria-label={label}
    >
      <source src="/media/amawa-film.mp4" type="video/mp4" />
    </video>
  );
}
