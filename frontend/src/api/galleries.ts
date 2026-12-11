import type { Gallery } from "@/types/gallery"
import { apiRequest } from "./client";

interface GalleryApiResponse {
  id: number
  owner: number
  name: string
  description: string
  artwork_count: number
  owner_username: string
}

interface CreateGalleryData {
    name: string
    description: string
}

interface UpdateGalleryData {
  name: string
  description: string
}

export async function getGalleries(): Promise<Gallery[]>{
    const data: GalleryApiResponse[] = await apiRequest<GalleryApiResponse[]>(
        "/api/galleries/",
    )

    return data.map((gallery) => ({
        id: String(gallery.id),
        ownerId: gallery.owner,
        name: gallery.name,
        description: gallery.description,
        artworkCount: gallery.artwork_count,
        artworkIds: [],
    }));
}

export async function createGallery(data: CreateGalleryData): Promise<Gallery>{
  const createdGallery = await apiRequest<GalleryApiResponse>(
    "/api/galleries/",
    {
      method: "POST",
      body: JSON.stringify(data),
    },
  );

    return {
        id: String(createdGallery.id),
        name: createdGallery.name,
        ownerId: createdGallery.owner,
        description: createdGallery.description,
        artworkCount: createdGallery.artwork_count,
        artworkIds: [],
    }
}

export async function deleteGallery(id: string): Promise<void>{
    await apiRequest<void>(`/api/galleries/${id}/`, {
        method: "DELETE",
    })
}

export async function updateGallery(id: string, data: UpdateGalleryData): Promise<Gallery>{
    const updatedGallery = await apiRequest<GalleryApiResponse>(
        `/api/galleries/${id}/`,
        {
            method: "PATCH",
            body: JSON.stringify(data),
        }
    )

    return {
        id: String(updatedGallery.id),
        name: updatedGallery.name,
        ownerId: updatedGallery.owner,
        description: updatedGallery.description,
        artworkCount: updatedGallery.artwork_count,
        artworkIds: [],
    }
}
