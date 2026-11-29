import { createReadStream } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { createClient } from "@sanity/client";

const workspaceRoot = process.cwd();
const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET ?? "production";
const token = process.env.SANITY_WRITE_TOKEN;
const apiVersion = process.env.SANITY_API_VERSION ?? "2026-06-29";
const imageExtensions = new Set([".avif", ".jpeg", ".jpg", ".png", ".webp"]);

const homepageCoverFrameByAlbum = {
  "black-and-white": "17921431411203128.jpg",
  colour: "17913122605116513.jpg"
};

const homepageHeroFramesByAlbum = {
  "black-and-white": [
    { legacyFilename: "17921431411203128.jpg" },
    { legacyFilename: "17926336663141554.jpg" },
    { legacyFilename: "17868018184615256.jpg" }
  ],
  colour: [
    { legacyFilename: "17963798683221415.jpg" },
    { sourceAlbumSlug: "black-and-white", legacyFilename: "17886273265159907.jpg" },
    { legacyFilename: "17996652862023889.jpg" }
  ]
};

const albumHeroFramesByAlbum = {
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

const openerFrameByAlbum = {
  "black-and-white": "17886273265159907.jpg",
  colour: "17963798683221415.jpg"
};

if (!projectId || !token) {
  console.error("Missing SANITY_PROJECT_ID or SANITY_WRITE_TOKEN.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false
});

function parseQuotedList(source) {
  return [...source.matchAll(/"([^"]+)"/g)].map((match) => match[1]);
}

function extractObjectBlock(source, key) {
  const keyIndex = source.indexOf(key);

  if (keyIndex === -1) {
    return "";
  }

  const openIndex = source.indexOf("{", keyIndex);
  let depth = 0;

  for (let index = openIndex; index < source.length; index += 1) {
    const char = source[index];

    if (char === "{") depth += 1;
    if (char === "}") depth -= 1;

    if (depth === 0) {
      return source.slice(openIndex + 1, index);
    }
  }

  return "";
}

function extractArrayBlock(source, key) {
  const keyIndex = source.indexOf(key);

  if (keyIndex === -1) {
    return "";
  }

  const openIndex = source.indexOf("[", keyIndex);
  let depth = 0;

  for (let index = openIndex; index < source.length; index += 1) {
    const char = source[index];

    if (char === "[") depth += 1;
    if (char === "]") depth -= 1;

    if (depth === 0) {
      return source.slice(openIndex + 1, index);
    }
  }

  return "";
}

async function readPhotoOrders() {
  const source = await readFile(join(workspaceRoot, "src", "data", "photoOrders.ts"), "utf8");

  return {
    colour: parseQuotedList(extractArrayBlock(source, "colour")),
    "black-and-white": parseQuotedList(extractArrayBlock(source, "\"black-and-white\""))
  };
}

async function readPhotoCrops() {
  const source = await readFile(join(workspaceRoot, "src", "data", "photoCrops.ts"), "utf8");
  const result = {};

  for (const slug of ["colour", "black-and-white"]) {
    const block = extractObjectBlock(source, slug === "colour" ? "colour" : "\"black-and-white\"");
    const entries = [...block.matchAll(/"([^"]+)":\s*"([^"]+)"/g)];

    result[slug] = Object.fromEntries(entries.map((match) => [match[1], match[2]]));
  }

  return result;
}

function parseFrontmatterValue(value) {
  const clean = value.trim();

  if (clean === "true") return true;
  if (clean === "false") return false;
  if (/^\d+$/.test(clean)) return Number(clean);
  if (clean.startsWith("\"") && clean.endsWith("\"")) return clean.slice(1, -1);

  return clean;
}

function parseAlbumMarkdown(source) {
  const [, frontmatter = "", body = ""] = source.split("---");
  const data = {};
  const lines = frontmatter.split(/\r?\n/);

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const scalar = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);

    if (!scalar) {
      continue;
    }

    const [, key, rawValue] = scalar;

    if (rawValue) {
      data[key] = parseFrontmatterValue(rawValue);
      continue;
    }

    const items = [];

    while (lines[index + 1]?.trim().startsWith("- ")) {
      index += 1;
      items.push(parseFrontmatterValue(lines[index].trim().slice(2)));
    }

    data[key] = items;
  }

  return {
    data,
    body: body.trim()
  };
}

async function readAlbum(slug) {
  const source = await readFile(join(workspaceRoot, "src", "content", "photoAlbums", `${slug}.md`), "utf8");
  return parseAlbumMarkdown(source);
}

async function listAlbumFiles(slug) {
  const entries = await readdir(join(workspaceRoot, "public", "photo", "albums", slug), {
    withFileTypes: true
  });

  return entries
    .filter((entry) => entry.isFile() && imageExtensions.has(extname(entry.name).toLowerCase()))
    .map((entry) => entry.name);
}

async function getOrUploadImageAsset(slug, filename) {
  const existing = await client.fetch(
    `*[_type == "sanity.imageAsset" && originalFilename == $filename][0]{_id}`,
    { filename }
  );

  if (existing?._id) {
    return existing._id;
  }

  const filePath = join(workspaceRoot, "public", "photo", "albums", slug, filename);
  const asset = await client.assets.upload("image", createReadStream(filePath), {
    filename,
    title: `${slug}/${filename}`
  });

  return asset._id;
}

async function buildPhotoItems(slug, albumTitle, orderedFiles, crops) {
  const items = [];

  for (const [index, filename] of orderedFiles.entries()) {
    const assetId = await getOrUploadImageAsset(slug, filename);

    items.push({
      _type: "object",
      _key: `${filename.replace(/[^a-zA-Z0-9]/g, "-")}-${index}`,
      legacyFilename: filename,
      alt: `${albumTitle}, frame ${index + 1}`,
      cropOverride: crops[slug]?.[filename],
      image: {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: assetId
        }
      }
    });

    console.log(`Prepared ${slug}/${filename}`);
  }

  return items;
}

async function seedAlbum(slug, orders, crops) {
  const { data, body } = await readAlbum(slug);
  const files = await listAlbumFiles(slug);
  const orderedFiles = [...orders[slug], ...files.filter((file) => !orders[slug].includes(file))];
  const photos = await buildPhotoItems(slug, data.title, orderedFiles, crops);

  const document = {
    _id: `photoAlbum.${slug}`,
    _type: "photoAlbum",
    title: data.title,
    slug: {
      _type: "slug",
      current: slug
    },
    summary: data.summary,
    albumNote: body,
    year: data.year,
    order: data.order,
    location: data.location,
    coverTone: data.coverTone,
    palette: data.palette,
    tags: data.tags,
    published: data.published,
    homepageCoverPhoto: homepageCoverFrameByAlbum[slug],
    albumOpenerPhoto: openerFrameByAlbum[slug],
    homepageHeroFrames: homepageHeroFramesByAlbum[slug]?.map((frame, index) => ({
      _type: "object",
      _key: `homepage-hero-${index}`,
      ...frame
    })),
    albumHeroFrames: albumHeroFramesByAlbum[slug],
    photos
  };

  await client.createOrReplace(document);
  console.log(`Seeded ${data.title} (${photos.length} photos)`);
}

const orders = await readPhotoOrders();
const crops = await readPhotoCrops();

await seedAlbum("black-and-white", orders, crops);
await seedAlbum("colour", orders, crops);

console.log("Photo Admin seed complete.");
