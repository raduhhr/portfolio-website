import { defineArrayMember, defineField, defineType } from "sanity";

const hexColorValidation = (Rule: any) =>
  Rule.regex(/^#(?:[0-9a-fA-F]{3}){1,2}$/, {
    name: "hex color",
    invert: false
  });

export const photoAlbum = defineType({
  name: "photoAlbum",
  title: "Photo Album",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96
      },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "albumNote",
      title: "Album Note",
      type: "text",
      rows: 5,
      description: "Shown in the album note section on the public site."
    }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(2000)
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      initialValue: 0,
      validation: (Rule) => Rule.integer().min(0)
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      initialValue: "Various"
    }),
    defineField({
      name: "coverTone",
      title: "Fallback Cover Tone",
      type: "string",
      initialValue: "#6b6b6b",
      validation: hexColorValidation
    }),
    defineField({
      name: "palette",
      title: "Palette",
      type: "array",
      of: [
        defineArrayMember({
          type: "string",
          validation: hexColorValidation
        })
      ],
      validation: (Rule) => Rule.required().min(3).max(5)
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({
      name: "published",
      title: "Published",
      type: "boolean",
      initialValue: true
    }),
    defineField({
      name: "homepageCoverPhoto",
      title: "Homepage Cover Filename",
      type: "string",
      description: "Legacy filename of the photo used on the /photo album card."
    }),
    defineField({
      name: "albumOpenerPhoto",
      title: "Album Opener Filename",
      type: "string",
      description: "Legacy filename of the large opener frame inside the album."
    }),
    defineField({
      name: "homepageHeroFrames",
      title: "Homepage Hero Frames",
      type: "array",
      description: "Curated hero frames for /photo. Use source album only when borrowing a frame from another album.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "legacyFilename",
              title: "Legacy Filename",
              type: "string",
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: "sourceAlbumSlug",
              title: "Source Album Slug",
              type: "string",
              description: "Leave blank when the frame belongs to this album."
            })
          ],
          preview: {
            select: {
              filename: "legacyFilename",
              album: "sourceAlbumSlug"
            },
            prepare({ filename, album }) {
              return {
                title: filename,
                subtitle: album ? `from ${album}` : "from this album"
              };
            }
          }
        })
      ]
    }),
    defineField({
      name: "albumHeroFrames",
      title: "Album Hero Frames",
      type: "array",
      of: [
        defineArrayMember({
          type: "string",
          title: "Legacy Filename"
        })
      ]
    }),
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: {
                hotspot: true
              },
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: "legacyFilename",
              title: "Legacy Filename",
              type: "string",
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: "alt",
              title: "Alternative Text",
              type: "string"
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "text",
              rows: 2
            }),
            defineField({
              name: "cropOverride",
              title: "CSS Crop Override",
              type: "string",
              description: "Optional object-position value, for example: 50% 40%."
            })
          ],
          preview: {
            select: {
              title: "legacyFilename",
              subtitle: "alt",
              media: "image"
            }
          }
        })
      ]
    })
  ],
  preview: {
    select: {
      title: "title",
      year: "year",
      media: "photos.0.image"
    },
    prepare({ title, year, media }) {
      return {
        title,
        subtitle: year ? String(year) : "Photo album",
        media
      };
    }
  }
});
