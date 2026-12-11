import {
  deletePin,
  getGalleryPins,
  type Pin,
} from "@/api/pins";
import ArtworkCard from "@/components/artwork/ArtworkCard";
import EditGallery from "@/components/gallery/EditGallery";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useGalleries } from "@/contexts/GalleryContext";
import type { Artwork } from "@/types/artwork";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { ArrowLeft, Trash2 } from "lucide-react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router";

function mapPinToArtwork(pin: Pin): Artwork {
  return {
    id: String(pin.artwork),
    title: pin.artwork_title,
    artistName: pin.artwork_artist_name,
    description: pin.artwork_description,
    imageUrl: pin.artwork_image_url,
    altText: pin.artwork_title,
  };
}

function GalleryDetailPage() {
  const { galleryId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    galleries,
    deleteGallery,
    updateGallery,
    updating,
  } = useGalleries();

  const { user, loading: authLoading } = useAuth();

  const gallery = galleries.find(
    (item) => item.id === galleryId,
  );

  const isOwner =
    !authLoading &&
    user?.id === gallery?.ownerId;

  const galleryPinsQuery = useQuery({
    queryKey: ["galleryPins", galleryId],
    queryFn: () => getGalleryPins(galleryId!),
    enabled: Boolean(galleryId),
  });

  const unpinMutation = useMutation({
    mutationFn: (pinId: number) =>
      deletePin(String(pinId)),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["galleryPins", galleryId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["galleries"],
        }),
      ]);
    },
  });

  if (!gallery) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight">
          Gallery not found
        </h1>

        <Button
          asChild
          className="mt-6"
          variant="outline"
        >
          <Link to="/galleries">
            Return to Galleries
          </Link>
        </Button>
      </main>
    );
  }

  const galleryPins = galleryPinsQuery.data ?? [];

  function handleUnpin(pin: Pin) {
    if (
      !gallery ||
      !isOwner ||
      unpinMutation.isPending
    ) {
      return;
    }

    const confirmed = window.confirm(
      `Remove "${pin.artwork_title}" from "${gallery.name}"?`,
    );

    if (!confirmed) {
      return;
    }

    unpinMutation.mutate(pin.id);
  }

  async function handleDeleteGallery() {
    if (!gallery) {
      return;
    }
    
    const confirmed = window.confirm(
      `Delete "${gallery.name}"? This cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    const success = await deleteGallery(gallery.id);

    if (success) {
      navigate("/galleries");
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Button asChild variant="ghost">
        <Link to="/galleries">
          <ArrowLeft aria-hidden="true" />
          <span className="sr-only">
            Back to galleries
          </span>
        </Link>
      </Button>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            {galleryPins.length} saved artworks
          </p>

          <h1 className="mt-2 text-4xl font-bold tracking-tight">
            {gallery.name}
          </h1>

          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
            {gallery.description}
          </p>
        </div>

        {isOwner && (
          <div className="flex gap-2">
            <EditGallery
              gallery={gallery}
              onUpdate={updateGallery}
              updating={updating}
            />

            <Button
              variant="destructive"
              onClick={handleDeleteGallery}
            >
              <Trash2 aria-hidden="true" />
              Delete gallery
            </Button>
          </div>
        )}
      </div>

      {galleryPinsQuery.isPending && (
        <p
          className="mt-10 text-muted-foreground"
          role="status"
        >
          Loading saved artwork...
        </p>
      )}

      {galleryPinsQuery.isError && (
        <p
          className="mt-10 text-destructive"
          role="alert"
        >
          Unable to load saved artwork.
        </p>
      )}

      {unpinMutation.isError && (
        <p
          className="mt-10 text-destructive"
          role="alert"
        >
          Unable to remove artwork from this gallery.
        </p>
      )}

      {!galleryPinsQuery.isPending &&
        !galleryPinsQuery.isError &&
        galleryPins.length > 0 && (
          <section
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            aria-label={`${gallery.name} artwork`}
          >
            {galleryPins.map((pin) => (
              <div
                key={pin.id}
                className="relative"
              >
                <ArtworkCard
                  artwork={mapPinToArtwork(pin)}
                />

                {isOwner && (
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="absolute right-2 top-2 z-10"
                    onClick={() => handleUnpin(pin)}
                    disabled={unpinMutation.isPending}
                    aria-label={`Remove ${pin.artwork_title} from gallery`}
                  >
                    <Trash2
                      className="size-4"
                      aria-hidden="true"
                    />
                  </Button>
                )}
              </div>
            ))}
          </section>
        )}

      {!galleryPinsQuery.isPending &&
        !galleryPinsQuery.isError &&
        galleryPins.length === 0 && (
          <section className="mt-10 rounded-xl border border-dashed p-10 text-center">
            <h2 className="text-lg font-semibold">
              This gallery is empty
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Save artwork to see it here.
            </p>
          </section>
        )}
    </main>
  );
}

export default GalleryDetailPage;