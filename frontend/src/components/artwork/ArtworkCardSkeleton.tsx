function ArtworkCardSkeleton() {
  return (
    <article
      className="overflow-hidden rounded-xl border bg-card"
      aria-hidden="true"
    >
      <div className="aspect-[4/5] animate-pulse bg-muted" />

      <div className="space-y-3 p-4">
        <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
      </div>
    </article>
  );
}

export default ArtworkCardSkeleton;