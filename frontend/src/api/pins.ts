import { apiRequest } from "./client";

export interface Pin {
    id: number;
    user: number;
    artwork: number;
    artwork_title: string;
    artwork_image_url: string;
    artwork_artist_name: string;
    artwork_description: string;
    gallery: number;
    gallery_name: string;
    created_at: string;
}

export async function createPin(
    artworkId: string,
    galleryId: string,
) : Promise<Pin> {
    return apiRequest<Pin>("/api/pins/", {
        method: "POST",
        body: JSON.stringify({
            artwork: Number(artworkId),
            gallery: Number(galleryId),
        }),
    });
}

export async function getGalleryPins(
    galleryId: string,
): Promise<Pin[]> {
    return apiRequest<Pin[]>(
        `/api/galleries/${galleryId}/pins/`,
    );
}

export async function deletePin(pinId: string): Promise<void> {
    await apiRequest<void>(`/api/pins/${pinId}/`, {
        method: "DELETE",
    })
}