import { getCollection } from "astro:content";
import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";
import { getPhotoCrop } from "./photoCrops";
import { getAlbumImages } from "./photo";
import type { AlbumImage, PhotoAlbum, PhotoHeroFrameRef } from "./photoTypes";

type PhotoContentSource = "auto" | "local" | "sanity";

interface SanityImageAsset {
  url?: string;
  metadata?: {
    dimensions?: {
      width?: number;
      height?: number;
    };
  };
}

interface SanityPhoto {
  legacyFilename?: string;
  alt?: string;
  caption?: string;
  cropOverride?: string;
  image?: {
    asset?: SanityImageAsset;
  };
}

interface SanityPhotoAlbum {
  _id?: string;
  title?: string;
  slug?: string;
  summary?: string;
  albumNote?: string;
  year?: number;
  order?: number;
  location?: string;
  coverTone?: string;
  palette?: string[];
  tags?: string[];
  published?: boolean;
  homepageCoverPhoto?: string;
  albumOpenerPhoto?: string;
  homepageHeroFrames?: Array<{
    legacyFilename?: string;
    sourceAlbumSlug?: string;
  }>;
  albumHeroFrames?: string[];
  photos?: SanityPhoto[];
}

const homepageCoverFrameByAlbum: Record<string, string> = {
  "black-and-white": "17921431411203128.jpg",
  colour: "17913122605116513.jpg"
};

const homepageHeroFramesByAlbum: Record<string, PhotoHeroFrameRef[]> = {
  "black-and-white": [
    { name: "17921431411203128.jpg" },
    { name: "17926336663141554.jpg" },
    { name: "17868018184615256.jpg" }
  ],
  colour: [
    { name: "17963798683221415.jpg" },
    { albumSlug: "black-and-white", name: "17886273265159907.jpg" },
    { name: "17996652862023889.jpg" }
  ]
};

const albumHeroFramesByAlbum: Record<string, string[]> = {
  "black-and-white": [
    "18035953054043853.jpg",
    "17897010637251594.jpg",
    "17867477440232478.jpg"
  ],
  colour: [
    "17897471401146965.jpg",
    "18084929653018411.jpg",
    "18022240627048647.jpg"
  ]
};

const openerFrameByAlbum: Record<string, string> = {
  "black-and-white": "17886273265159907.jpg",
  colour: "17963798683221415.jpg"
};

const photoAlbumsQuery = `*[_type == "photoAlbum" && published == true]{
  _id,
  title,
  "slug": slug.current,
  summary,
  albumNote,
  year,
  order,
  location,
  coverTone,
  palette,
  tags,
  published,
  homepageCoverPhoto,
  albumOpenerPhoto,
  homepageHeroFrames,
  albumHeroFrames,
  photos[]{
    legacyFilename,
    alt,
    caption,
    cropOverride,
    image{
      ...,
      asset->{
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      }
    }
  }
}`;

function getEnv(name: string) {
  return (import.meta.env[name] as string | undefined) ?? globalThis.process?.env?.[name];
}

function getContentSource(): PhotoContentSource {
  const source = getEnv("PHOTO_CONTENT_SOURCE");

  if (source === "local" || source === "sanity" || source === "auto") {
    return source;
  }

  return "auto";
}

function getSanityProjectId() {
  return getEnv("SANITY_PROJECT_ID") ?? getEnv("PUBLIC_SANITY_PROJECT_ID");
}

function getSanityDataset() {
  return getEnv("SANITY_DATASET") ?? getEnv("PUBLIC_SANITY_DATASET") ?? "production";
}

function isSanityConfigured() {
  const projectId = getSanityProjectId();

  return Boolean(projectId && projectId !== "replace-with-project-id");
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#39;");
}

function renderTextAsHtml(value?: string) {
  const paragraphs = value
    ?.trim()
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs?.length) {
    return "";
  }

  return paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
}

function withImageDefaults(images: AlbumImage[], album: Pick<PhotoAlbum, "slug" | "data">) {
  return images.map((image, index) => ({
    ...image,
    alt: image.alt ?? `${album.data.title}, frame ${index + 1}`,
    crop: image.crop ?? getPhotoCrop(album.slug, image.name)
  }));
}

function buildSanityClient() {
  const projectId = getSanityProjectId();

  if (!projectId) {
    return undefined;
  }

  return createClient({
    projectId,
    dataset: getSanityDataset(),
    apiVersion: getEnv("SANITY_API_VERSION") ?? "2026-06-29",
    useCdn: getEnv("SANITY_USE_CDN") !== "false",
    token: getEnv("SANITY_READ_TOKEN") || undefined,
    perspective: "published"
  });
}

async function getLocalPhotoAlbums(): Promise<PhotoAlbum[]> {
  const entries = await getCollection("photoAlbums", ({ data }) => data.published);

  return Promise.all(
    entries.map(async (entry) => {
      const localImages = await getAlbumImages(entry.slug);
      const album: PhotoAlbum = {
        id: entry.id,
        slug: entry.slug,
        data: {
          ...entry.data,
          albumNote: entry.body,
          frameCount: localImages.length || entry.data.frameCount,
          homepageCoverPhoto: homepageCoverFrameByAlbum[entry.slug],
          homepageHeroFrames: homepageHeroFramesByAlbum[entry.slug],
          albumHeroFrames: albumHeroFramesByAlbum[entry.slug],
          albumOpenerPhoto: openerFrameByAlbum[entry.slug]
        },
        contentHtml: renderTextAsHtml(entry.body),
        images: []
      };

      album.images = withImageDefaults(localImages, album);
      return album;
    })
  );
}

function toHeroFrameRefs(frames?: SanityPhotoAlbum["homepageHeroFrames"]): PhotoHeroFrameRef[] | undefined {
  const refs = frames
    ?.map((frame) => {
      if (!frame.legacyFilename) {
        return undefined;
      }

      return {
        name: frame.legacyFilename,
        albumSlug: frame.sourceAlbumSlug || undefined
      };
    })
    .filter((frame): frame is PhotoHeroFrameRef => Boolean(frame));

  return refs?.length ? refs : undefined;
}

function getSanityImageUrl(builder: ReturnType<typeof createImageUrlBuilder>, photo: SanityPhoto) {
  if (!photo.image) {
    return photo.image?.asset?.url;
  }

  try {
    return builder.image(photo.image).auto("format").quality(88).url();
  } catch {
    return photo.image.asset?.url;
  }
}

function mapSanityAlbum(source: SanityPhotoAlbum, builder: ReturnType<typeof createImageUrlBuilder>): PhotoAlbum {
  const slug = source.slug ?? "";
  const images: AlbumImage[] =
    source.photos
      ?.map((photo, index) => {
        const src = getSanityImageUrl(builder, photo);

        if (!src) {
          return undefined;
        }

        const name = photo.legacyFilename ?? `sanity-photo-${index + 1}`;
        const dimensions = photo.image?.asset?.metadata?.dimensions;

        return {
          name,
          src,
          width: dimensions?.width,
          height: dimensions?.height,
          alt: photo.alt,
          caption: photo.caption,
          crop: photo.cropOverride
        };
      })
      .filter((image): image is AlbumImage => Boolean(image)) ?? [];

  const album: PhotoAlbum = {
    id: source._id,
    slug,
    data: {
      title: source.title ?? "Untitled album",
      summary: source.summary ?? "",
      year: source.year ?? new Date().getFullYear(),
      order: source.order ?? 0,
      location: source.location ?? "Various",
      coverTone: source.coverTone ?? "#6b6b6b",
      palette: source.palette?.length ? source.palette : ["#202020", "#606060", "#a0a0a0"],
      frameCount: images.length,
      tags: source.tags ?? [],
      published: source.published ?? true,
      albumNote: source.albumNote,
      homepageCoverPhoto: source.homepageCoverPhoto,
      albumOpenerPhoto: source.albumOpenerPhoto,
      homepageHeroFrames: toHeroFrameRefs(source.homepageHeroFrames),
      albumHeroFrames: source.albumHeroFrames
    },
    contentHtml: renderTextAsHtml(source.albumNote),
    images: []
  };

  album.images = withImageDefaults(images, album);
  return album;
}

async function getSanityPhotoAlbums() {
  const client = buildSanityClient();

  if (!client) {
    return [];
  }

  const builder = createImageUrlBuilder(client);
  const albums = await client.fetch<SanityPhotoAlbum[]>(photoAlbumsQuery);

  return albums.filter((album) => album.slug).map((album) => mapSanityAlbum(album, builder));
}

export async function getPhotoAlbums(): Promise<PhotoAlbum[]> {
  const source = getContentSource();

  if (source === "local") {
    return getLocalPhotoAlbums();
  }

  if (source === "sanity" || isSanityConfigured()) {
    try {
      const sanityAlbums = await getSanityPhotoAlbums();

      if (sanityAlbums.length > 0 || source === "sanity") {
        return sanityAlbums;
      }
    } catch (error) {
      if (source === "sanity") {
        throw error;
      }

      console.warn("Sanity photo content fetch failed; falling back to local photo content.");
    }
  }

  return getLocalPhotoAlbums();
}

export async function getPhotoAlbumBySlug(slug: string) {
  const albums = await getPhotoAlbums();

  return albums.find((album) => album.slug === slug);
}
