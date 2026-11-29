import { defineCollection, z } from "astro:content";

const photoAlbums = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number().int(),
    order: z.number().int().nonnegative().default(0),
    location: z.string(),
    coverTone: z.string(),
    palette: z.array(z.string()).min(3).max(5),
    frameCount: z.number().int().nonnegative(),
    tags: z.array(z.string()).default([]),
    published: z.boolean().default(true)
  })
});

export const collections = {
  photoAlbums
};
