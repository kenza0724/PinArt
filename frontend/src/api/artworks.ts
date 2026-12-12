import type { Artwork } from "@/types/artwork"
import { apiRequest } from "./client";

interface ArtworkApiResponse {
  id: number
  title: string
  description: string
  image_url: string
  owner_username: string
}

interface PaginatedArtworkResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: ArtworkApiResponse[];
}

export interface ArtworkPage {
    artworks: Artwork[];
    count: number;
    next: string | null;
    previous: string | null;
}

interface CreateArtworkData {
    title: string;
    description: string;
    image: File;
}

function mapArtwork(artwork: ArtworkApiResponse): Artwork {
  return {
    id: String(artwork.id),
    title: artwork.title,
    artistName: artwork.owner_username,
    description: artwork.description,
    imageUrl: artwork.image_url,
    altText: artwork.title,
  };
}

export async function getArtworks(
  page = 1,
): Promise<ArtworkPage> {
  const data =
    await apiRequest<PaginatedArtworkResponse>(
      `/api/artworks/?page=${page}`,
    );

  return {
    artworks: data.results.map(mapArtwork),
    count: data.count,
    next: data.next,
    previous: data.previous,
  };
}

export async function getArtwork(
  id: string,
): Promise<Artwork> {
  const artwork = await apiRequest<ArtworkApiResponse>(
    `/api/artworks/${id}/`,
  );

  return mapArtwork(artwork);
}

export async function createArtwork(
  data: CreateArtworkData,
): Promise<Artwork> {
  const formData = new FormData();

  formData.append("title", data.title);
  formData.append("description", data.description);
  formData.append("image", data.image);

  const artwork = await apiRequest<ArtworkApiResponse>(
    "/api/artworks/",
    {
      method: "POST",
      body: formData,
    },
  );

  return mapArtwork(artwork);
}