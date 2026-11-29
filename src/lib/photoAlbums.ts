import type { PhotoAlbum } from "./photoTypes";

export function sortPhotoAlbums<T extends Pick<PhotoAlbum, "slug" | "data">>(albums: T[]) {
  return [...albums].sort((left, right) => {
    const byYear = right.data.year - left.data.year;

    if (byYear !== 0) {
      return byYear;
    }

    const byOrder = left.data.order - right.data.order;

    if (byOrder !== 0) {
      return byOrder;
    }

    return left.data.title.localeCompare(right.data.title);
  });
}

export function getAdjacentPhotoAlbums<T extends Pick<PhotoAlbum, "slug" | "data">>(
  albums: T[],
  slug: string
) {
  const index = albums.findIndex((album) => album.slug === slug);

  return {
    previous: index > 0 ? albums[index - 1] : undefined,
    next: index !== -1 && index < albums.length - 1 ? albums[index + 1] : undefined
  };
}
