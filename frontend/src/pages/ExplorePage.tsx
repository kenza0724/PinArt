import { getArtworks } from "@/api/artworks";
import ArtworkCard from "@/components/artwork/ArtworkCard";
import ArtworkCardSkeleton from "@/components/artwork/ArtworkCardSkeleton";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const skeletonCards = Array.from({ length: 8 });

function ExplorePage() {
  const [page, setPage] = useState(1);

  const { data, isPending, isFetching, isError } = useQuery({
    queryKey: ["artworks", page],
    queryFn: () => getArtworks(page),
  });

  const artworks = data?.artworks ?? [];
  const hasPreviousPage = Boolean(data?.previous);
  const hasNextPage = Boolean(data?.next);

  function handlePreviousPage() {
    if (hasPreviousPage && !isFetching) {
      setPage((currentPage) => currentPage - 1);
    }
  }

  function handleNextPage() {
    if (hasNextPage && !isFetching) {
      setPage((currentPage) => currentPage + 1);
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Explore artwork</h1>

      <p className="mt-2 text-muted-foreground">
        Discover artwork from the PinArt community.
      </p>

      {isPending && (
        <>
          <p className="sr-only" role="status">
            Loading artworks...
          </p>

          <section
            className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4"
            aria-label="Loading artwork"
          >
            {skeletonCards.map((_, index) => (
              <div key={index} className="mb-6 break-inside-avoid">
                <ArtworkCardSkeleton />
              </div>
            ))}
          </section>
        </>
      )}

      {isFetching && !isPending && (
        <p className="mt-8 text-sm text-muted-foreground" role="status">
          Loading more artwork...
        </p>
      )}

      {isError && (
        <p className="mt-8 text-destructive" role="alert">
          Unable to load artwork.
        </p>
      )}

      {!isPending && !isError && artworks.length === 0 && (
        <p className="mt-8 text-muted-foreground">No artwork available yet.</p>
      )}

      {!isPending && !isError && artworks.length > 0 && (
        <section
          className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3 xl:columns-4"
          aria-label="Artwork feed"
        >
          {artworks.map((artwork) => (
            <div key={artwork.id} className="mb-6 break-inside-avoid">
              <ArtworkCard artwork={artwork} masonry />
            </div>
          ))}
        </section>
      )}

      {!isPending && !isError && data && (hasPreviousPage || hasNextPage) && (
        <nav
          className="mt-10 flex items-center justify-center gap-4"
          aria-label="Artwork pagination"
        >
          <button
            type="button"
            onClick={handlePreviousPage}
            disabled={!hasPreviousPage || isFetching}
            className="rounded-md border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          <span className="text-sm text-muted-foreground">Page {page}</span>

          <button
            type="button"
            onClick={handleNextPage}
            disabled={!hasNextPage || isFetching}
            className="rounded-md border px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </nav>
      )}
    </main>
  );
}

export default ExplorePage;
