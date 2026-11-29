import { photoCrops } from "../data/photoCrops";

export function getPhotoCrop(slug: string, imageName?: string) {
  if (!imageName) {
    return undefined;
  }

  return photoCrops[slug]?.[imageName];
}
