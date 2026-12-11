import { createPin } from "@/api/pins";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { useGalleries } from "@/contexts/GalleryContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

interface SaveToGalleryDialogProps {
  artworkId: string;
}

function SaveToGalleryDialog({ artworkId }: SaveToGalleryDialogProps) {
  const { user } = useAuth();
  const { galleries, loading: galleriesLoading } = useGalleries();
  const queryClient = useQueryClient();

  const [isOpen, setIsOpen] = useState(false);
  const [selectedGalleryId, setSelectedGalleryId] = useState("");

  const ownedGalleries = galleries.filter(
    (gallery) => gallery.ownerId === user?.id,
  );

  const pinMutation = useMutation({
    mutationFn: (galleryId: string) => createPin(artworkId, galleryId),

    onSuccess: async (_pin, galleryId) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["galleries"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["galleryPins", galleryId],
        }),
      ]);

      setIsOpen(false);
      setSelectedGalleryId("")
    },
  });

  function handleOpenChange(open: boolean) {
    setIsOpen(open);

    if (open) {
      setSelectedGalleryId(ownedGalleries[0]?.id ?? "");
      pinMutation.reset();
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedGalleryId) {
      return;
    }

    pinMutation.mutate(selectedGalleryId);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline">Save to gallery</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Save artwork</DialogTitle>

          <DialogDescription>
            Choose a gallery for this artwork.
          </DialogDescription>
        </DialogHeader>

        {!galleriesLoading && ownedGalleries.length === 0 && (
          <p className="text-sm text-muted-foreground">
            You do not have any galleries yet. Create one before saving artwork.
          </p>
        )}

        {!galleriesLoading && ownedGalleries.length > 0 && (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <div className="grid gap-2">
              <Label htmlFor="gallery-select">Gallery</Label>
              <select
                id="gallery-select"
                value={selectedGalleryId}
                onChange={(event) => setSelectedGalleryId(event.target.value)}
                className="h-10 rounded-md border bg-background px-3 text-sm"
              >
                {ownedGalleries.map((gallery) => (
                  <option key={gallery.id} value={gallery.id}>
                    {gallery.name}
                  </option>
                ))}
              </select>
            </div>

            {pinMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                This artwork may already be saved in that gallery.
              </p>
            )}

            <DialogFooter>
              <Button
                type="submit"
                disabled={!selectedGalleryId || pinMutation.isPending}
              >
                {pinMutation.isPending ? "Saving..." : "Save artwork"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default SaveToGalleryDialog;
