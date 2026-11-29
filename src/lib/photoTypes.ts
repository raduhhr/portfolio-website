export interface AlbumImage {
  name: string;
  src: string;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
  crop?: string;
}

export interface PhotoHeroFrameRef {
  name: string;
  albumSlug?: string;
}

export interface PhotoAlbumData {
  title: string;
  summary: string;
  year: number;
  order: number;
  location: string;
  coverTone: string;
  palette: string[];
  frameCount: number;
  tags: string[];
  published: boolean;
  albumNote?: string;
  homepageCoverPhoto?: string;
  albumOpenerPhoto?: string;
  homepageHeroFrames?: PhotoHeroFrameRef[];
  albumHeroFrames?: string[];
}

export interface PhotoAlbum {
  id?: string;
  slug: string;
  data: PhotoAlbumData;
  contentHtml: string;
  images: AlbumImage[];
}

export interface PhotoAlbumWithSelection {
  entry: PhotoAlbum;
  images: AlbumImage[];
  previewImages: AlbumImage[];
  coverImage?: AlbumImage;
  imageCount: number;
}
