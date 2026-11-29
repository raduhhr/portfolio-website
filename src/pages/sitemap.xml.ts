import { execFile } from "node:child_process";
import { join, relative } from "node:path";
import { promisify } from "node:util";
import { absoluteSiteUrl, socialPreview } from "../data/seo";
import { webdevCases } from "../data/webdevCases";
import { guidePath } from "../data/webdevGuide";
import { listFilesRecursive, resolvePublicAssetPath } from "../lib/assetMetadata";
import { getPhotoAlbums } from "../lib/photoContent";

export const prerender = true;
const execFileAsync = promisify(execFile);

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&apos;");
}

function renderImage(loc: string) {
  return `<image:image><image:loc>${escapeXml(loc)}</image:loc></image:image>`;
}

function renderUrl(entry: { loc: string; lastmod?: Date; images?: string[] }) {
  const lastmod = entry.lastmod ? `<lastmod>${entry.lastmod.toISOString()}</lastmod>` : "";
  const images = [...new Set(entry.images ?? [])].map(renderImage).join("");

  return `<url><loc>${escapeXml(entry.loc)}</loc>${lastmod}${images}</url>`;
}

async function getGitLastModifiedAt(paths: string[]) {
  const workspaceRoot = process.cwd();
  const timestamps = await Promise.all(
    paths.map(async (filePath) => {
      try {
        const relativePath = relative(workspaceRoot, filePath).replaceAll("\\", "/");
        const { stdout } = await execFileAsync("git", ["log", "-1", "--format=%cI", "--", relativePath], {
          cwd: workspaceRoot
        });
        const value = stdout.trim();

        if (!value) {
          return undefined;
        }

        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? undefined : date;
      } catch {
        return undefined;
      }
    })
  );

  return timestamps
    .filter((value): value is Date => value instanceof Date)
    .sort((left, right) => right.getTime() - left.getTime())[0];
}

export async function GET() {
  const publishedAlbums = await getPhotoAlbums();
  const workspaceRoot = process.cwd();
  const photoAlbumContentFiles = await listFilesRecursive(join(workspaceRoot, "src", "content", "photoAlbums"));
  const photoAlbumPublicFiles = await listFilesRecursive(join(workspaceRoot, "public", "photo", "albums"));
  const devopsComponentFiles = await listFilesRecursive(join(workspaceRoot, "src", "components", "devops"));
  const webdevComponentFiles = await listFilesRecursive(join(workspaceRoot, "src", "components", "webdev"));

  const staticUrls = [
    {
      loc: absoluteSiteUrl("/"),
      lastmod: await getGitLastModifiedAt([
        join(workspaceRoot, "src", "pages", "index.astro"),
        join(workspaceRoot, "src", "styles", "global.css"),
        join(workspaceRoot, "src", "data", "seo.ts")
      ]),
      images: [absoluteSiteUrl(socialPreview.rootImage)]
    },
    {
      loc: absoluteSiteUrl("/devops/"),
      lastmod: await getGitLastModifiedAt([
        join(workspaceRoot, "src", "pages", "devops", "index.astro"),
        join(workspaceRoot, "src", "layouts", "DevopsLayout.astro"),
        join(workspaceRoot, "src", "styles", "devops.css"),
        join(workspaceRoot, "src", "data", "devops.ts"),
        join(workspaceRoot, "src", "data", "devopsCopy.ts"),
        ...devopsComponentFiles
      ]),
      images: [absoluteSiteUrl(socialPreview.devopsImage)]
    },
    {
      loc: absoluteSiteUrl("/devops/ro/"),
      lastmod: await getGitLastModifiedAt([
        join(workspaceRoot, "src", "pages", "devops", "ro", "index.astro"),
        join(workspaceRoot, "src", "layouts", "DevopsLayout.astro"),
        join(workspaceRoot, "src", "styles", "devops.css"),
        join(workspaceRoot, "src", "data", "devops.ts"),
        join(workspaceRoot, "src", "data", "devops.ro.ts"),
        join(workspaceRoot, "src", "data", "devopsCopy.ts"),
        ...devopsComponentFiles
      ]),
      images: [absoluteSiteUrl(socialPreview.devopsImage)]
    },
    {
      loc: absoluteSiteUrl("/photo/"),
      lastmod: await getGitLastModifiedAt([
        join(workspaceRoot, "src", "pages", "photo", "index.astro"),
        join(workspaceRoot, "src", "components", "AlbumCard.astro"),
        ...photoAlbumContentFiles,
        ...photoAlbumPublicFiles
      ]),
      images: [absoluteSiteUrl(socialPreview.photoImage)]
    },
    {
      loc: absoluteSiteUrl("/webdev/"),
      lastmod: await getGitLastModifiedAt([
        join(workspaceRoot, "src", "pages", "webdev", "index.astro"),
        join(workspaceRoot, "src", "layouts", "WebdevLayout.astro"),
        join(workspaceRoot, "src", "styles", "webdev.css"),
        join(workspaceRoot, "src", "data", "webdevCopy.ts"),
        join(workspaceRoot, "public", "webdev", "site-v4.js"),
        ...webdevComponentFiles
      ]),
      images: [absoluteSiteUrl(socialPreview.webdevImage)]
    },
    {
      loc: absoluteSiteUrl("/webdev/en/"),
      lastmod: await getGitLastModifiedAt([
        join(workspaceRoot, "src", "pages", "webdev", "en.astro"),
        join(workspaceRoot, "src", "layouts", "WebdevLayout.astro"),
        join(workspaceRoot, "src", "styles", "webdev.css"),
        join(workspaceRoot, "src", "data", "webdevCopy.ts"),
        join(workspaceRoot, "public", "webdev", "site-v4.js"),
        ...webdevComponentFiles
      ]),
      images: [absoluteSiteUrl(socialPreview.webdevEnglishImage)]
    },
    ...(await Promise.all(
      ["", ...webdevCases.map((study) => `${study.slug}/`)].flatMap((slug) => [
        { path: `/webdev/studii-de-caz/${slug}`, image: socialPreview.webdevImage },
        { path: `/webdev/en/case-studies/${slug}`, image: socialPreview.webdevEnglishImage }
      ]).map(async ({ path, image }) => ({
        loc: absoluteSiteUrl(path),
        lastmod: await getGitLastModifiedAt([
          join(workspaceRoot, "src", "data", "webdevCases.ts"),
          join(workspaceRoot, "src", "data", "webdevCopy.ts"),
          join(workspaceRoot, "src", "components", "webdev", "WebdevCase.astro"),
          join(workspaceRoot, "src", "components", "webdev", "WebdevCaseIndex.astro"),
          join(workspaceRoot, "src", "layouts", "WebdevLayout.astro"),
          join(workspaceRoot, "src", "styles", "webdev.css")
        ]),
        images: [absoluteSiteUrl(image)]
      }))
    )),
    ...(await Promise.all(
      (["ro", "en"] as const).map(async (lang) => ({
        loc: absoluteSiteUrl(guidePath(lang)),
        lastmod: await getGitLastModifiedAt([
          join(workspaceRoot, "src", "data", "webdevGuide.ts"),
          join(workspaceRoot, "src", "data", "webdevCopy.ts"),
          join(workspaceRoot, "src", "components", "webdev", "WebdevGuide.astro"),
          join(workspaceRoot, "src", "layouts", "WebdevLayout.astro"),
          join(workspaceRoot, "src", "styles", "webdev.css")
        ]),
        images: [absoluteSiteUrl(lang === "en" ? socialPreview.webdevEnglishImage : socialPreview.webdevImage)]
      }))
    ))
  ];

  const albumUrls = await Promise.all(
    publishedAlbums.map(async (album) => {
      const albumImagePaths = album.images
        .map((image) => resolvePublicAssetPath(image.src))
        .filter((path): path is string => Boolean(path));

      return {
        loc: absoluteSiteUrl(`/photo/albums/${album.slug}/`),
        lastmod: await getGitLastModifiedAt([
          join(workspaceRoot, "src", "pages", "photo", "albums", "[slug].astro"),
          join(workspaceRoot, "src", "content", "photoAlbums", `${album.slug}.md`),
          ...albumImagePaths
        ]),
        images: album.images.map((image) =>
          image.src.startsWith("http") ? image.src : absoluteSiteUrl(image.src)
        )
      };
    })
  );

  const urls = [...staticUrls, ...albumUrls].map(renderUrl).join("");
  const body = `<?xml version="1.0" encoding="UTF-8"?>` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8"
    }
  });
}
