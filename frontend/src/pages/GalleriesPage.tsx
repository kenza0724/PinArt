import CreateGalleryDialog from "@/components/gallery/CreateGalleryDialog"
import GalleryCard from "@/components/gallery/GalleryCard"
import { useGalleries } from "@/contexts/GalleryContext"
import { useAuth } from "@/contexts/AuthContext"

function GalleriesPage() {
    const { galleries, createGallery, loading, error, creating } = useGalleries()
    const { user, loading: authLoading } = useAuth()

    return (
        <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Galleries</h1>
                    <p className="mt-2 text-muted-foreground">
                        Curate the artwork that inspired you.
                    </p>
                </div>
                {user && !authLoading && (
                    <CreateGalleryDialog onCreate={createGallery} creating={creating} />
                )}

            </div>

            {loading && (
                <p className="mt-8 text-muted-foreground" role="status">
                    Loading galleries...
                </p>
            )}

            {error && (
                <p className="mt-8 text-destructive" role="alert">
                    {error}
                </p>
            )}

            {!loading && !error && galleries.length === 0 && (
                <p className="mt-8 text-muted-foreground">
                    No galleries available yet.
                </p>
            )}

            {!loading && !error && galleries.length > 0 && (
                <section
                    className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    aria-label="Your galleries"
                >
                    {galleries.map((gallery) => (
                        <GalleryCard key={gallery.id} gallery={gallery} />
                    ))}
                </section>
            )}
        </main>
    )
}

export default GalleriesPage