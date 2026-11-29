import { readdir } from "node:fs/promises";
import { extname, join } from "node:path";
import { photoOrders } from "../data/photoOrders";
import { getImageDimensionsFromFile } from "./assetMetadata";
import type { AlbumImage } from "./photoTypes";

const photoAlbumsDirectory = join(process.cwd(), "public", "photo", "albums");
const supportedImageExtensions = new Set([".avif", ".jpeg", ".jpg", ".png", ".webp"]);

function encodePathSegment(segment: string) {
  return encodeURIComponent(segment);
}

function sortAlbumNames(slug: string, names: string[]) {
  const orderedNames = [...names].sort((left, right) =>
    left.localeCompare(right, undefined, { numeric: true })
  );
  const albumOrder = photoOrders[slug];

  if (!albumOrder) {
    return orderedNames;
  }

  const duplicates = albumOrder.filter(
    (name, index) => albumOrder.indexOf(name) !== index
  );

  if (duplicates.length > 0) {
    throw new Error(
      `Album order for "${slug}" contains duplicate entries: ${[...new Set(duplicates)].join(", ")}`
    );
  }

  const knownNames = new Set(orderedNames);
  const missingFiles = albumOrder.filter((name) => !knownNames.has(name));

  if (missingFiles.length > 0) {
    throw new Error(
      `Album order for "${slug}" references missing files: ${missingFiles.join(", ")}`
    );
  }

  const orderIndex = new Map(albumOrder.map((name, index) => [name, index]));

  return orderedNames.sort((left, right) => {
    const leftIndex = orderIndex.get(left);
    const rightIndex = orderIndex.get(right);

    if (leftIndex === undefined && rightIndex === undefined) {
      return left.localeCompare(right, undefined, { numeric: true });
    }

    if (leftIndex === undefined) {
      return 1;
    }

    if (rightIndex === undefined) {
      return -1;
    }

    return leftIndex - rightIndex;
  });
}

export async function getAlbumImages(slug: string): Promise<AlbumImage[]> {
  try {
    const entries = await readdir(join(photoAlbumsDirectory, slug), { withFileTypes: true });

    return Promise.all(
      sortAlbumNames(
      slug,
      entries
      .filter(
        (entry) =>
          entry.isFile() && supportedImageExtensions.has(extname(entry.name).toLowerCase())
      )
      .map((entry) => entry.name)
    )
        .map(async (name) => {
          const filePath = join(photoAlbumsDirectory, slug, name);
          const dimensions = await getImageDimensionsFromFile(filePath);

          return {
            name,
            src: `/photo/albums/${encodePathSegment(slug)}/${encodePathSegment(name)}`,
            width: dimensions?.width,
            height: dimensions?.height
          };
        })
    );
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    throw error;
  }
}

export function pickShowcaseImages(images: AlbumImage[], count: number): AlbumImage[] {
  if (count <= 0 || images.length === 0) {
    return [];
  }

  if (images.length <= count) {
    return images;
  }

  const picks = [0];
  const lastIndex = images.length - 1;
  const remainingSlots = count - 1;

  for (let index = 1; index <= remainingSlots; index += 1) {
    picks.push(Math.round((index / remainingSlots) * lastIndex));
  }

  return [...new Set(picks)].map((imageIndex) => images[imageIndex]).filter(Boolean);
}
