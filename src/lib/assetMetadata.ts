import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join } from "node:path";

export interface ImageDimensions {
  width: number;
  height: number;
}

const imageDimensionsCache = new Map<string, Promise<ImageDimensions | undefined>>();

function isJpegSofMarker(marker: number) {
  return [
    0xc0,
    0xc1,
    0xc2,
    0xc3,
    0xc5,
    0xc6,
    0xc7,
    0xc9,
    0xca,
    0xcb,
    0xcd,
    0xce,
    0xcf
  ].includes(marker);
}

function parsePngDimensions(buffer: Buffer): ImageDimensions | undefined {
  if (buffer.length < 24) return undefined;

  return {
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20)
  };
}

function parseJpegDimensions(buffer: Buffer): ImageDimensions | undefined {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    return undefined;
  }

  let offset = 2;

  while (offset + 3 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    const marker = buffer[offset + 1];
    offset += 2;

    if (marker === 0xd8 || marker === 0x01) {
      continue;
    }

    if (marker === 0xd9 || marker === 0xda) {
      break;
    }

    if (offset + 1 >= buffer.length) {
      break;
    }

    const segmentLength = buffer.readUInt16BE(offset);

    if (segmentLength < 2 || offset + segmentLength > buffer.length) {
      break;
    }

    if (isJpegSofMarker(marker) && offset + 7 < buffer.length) {
      return {
        height: buffer.readUInt16BE(offset + 3),
        width: buffer.readUInt16BE(offset + 5)
      };
    }

    offset += segmentLength;
  }

  return undefined;
}

function parseWebpDimensions(buffer: Buffer): ImageDimensions | undefined {
  if (
    buffer.length < 30 ||
    buffer.toString("ascii", 0, 4) !== "RIFF" ||
    buffer.toString("ascii", 8, 12) !== "WEBP"
  ) {
    return undefined;
  }

  const chunkType = buffer.toString("ascii", 12, 16);

  if (chunkType === "VP8X") {
    return {
      width: 1 + buffer.readUIntLE(24, 3),
      height: 1 + buffer.readUIntLE(27, 3)
    };
  }

  if (chunkType === "VP8L" && buffer[20] === 0x2f) {
    return {
      width: 1 + buffer[21] + ((buffer[22] & 0x3f) << 8),
      height: 1 + ((buffer[22] & 0xc0) >> 6) + (buffer[23] << 2) + ((buffer[24] & 0x0f) << 10)
    };
  }

  if (
    chunkType === "VP8 " &&
    buffer[23] === 0x9d &&
    buffer[24] === 0x01 &&
    buffer[25] === 0x2a
  ) {
    return {
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff
    };
  }

  return undefined;
}

function parseSvgDimensions(svgSource: string): ImageDimensions | undefined {
  const widthMatch = svgSource.match(/\bwidth=["']([\d.]+)(?:px)?["']/i);
  const heightMatch = svgSource.match(/\bheight=["']([\d.]+)(?:px)?["']/i);

  if (widthMatch && heightMatch) {
    return {
      width: Math.round(Number(widthMatch[1])),
      height: Math.round(Number(heightMatch[1]))
    };
  }

  const viewBoxMatch = svgSource.match(/\bviewBox=["'][^"']*?(-?[\d.]+)\s+(-?[\d.]+)\s+([\d.]+)\s+([\d.]+)["']/i);

  if (!viewBoxMatch) {
    return undefined;
  }

  return {
    width: Math.round(Number(viewBoxMatch[3])),
    height: Math.round(Number(viewBoxMatch[4]))
  };
}

export function resolvePublicAssetPath(assetPath: string) {
  const cleanPath = assetPath.split("?")[0]?.split("#")[0] ?? "";

  if (!cleanPath.startsWith("/")) {
    return undefined;
  }

  return join(
    process.cwd(),
    "public",
    ...cleanPath
      .split("/")
      .filter(Boolean)
      .map((segment) => decodeURIComponent(segment))
  );
}

export async function getImageDimensionsFromFile(filePath: string): Promise<ImageDimensions | undefined> {
  const cached = imageDimensionsCache.get(filePath);

  if (cached) {
    return cached;
  }

  const task = (async () => {
    const extension = extname(filePath).toLowerCase();

    if (extension === ".svg") {
      const svgSource = await readFile(filePath, "utf8");
      return parseSvgDimensions(svgSource);
    }

    const buffer = await readFile(filePath);

    if (extension === ".png") {
      return parsePngDimensions(buffer);
    }

    if (extension === ".jpg" || extension === ".jpeg") {
      return parseJpegDimensions(buffer);
    }

    if (extension === ".webp") {
      return parseWebpDimensions(buffer);
    }

    return undefined;
  })().catch(() => undefined);

  imageDimensionsCache.set(filePath, task);
  return task;
}

export async function getPublicImageDimensions(assetPath: string) {
  const filePath = resolvePublicAssetPath(assetPath);

  if (!filePath) {
    return undefined;
  }

  return getImageDimensionsFromFile(filePath);
}

export async function listFilesRecursive(rootPath: string): Promise<string[]> {
  try {
    const entries = await readdir(rootPath, { withFileTypes: true });
    const nested = await Promise.all(
      entries.map(async (entry) => {
        const entryPath = join(rootPath, entry.name);

        if (entry.isDirectory()) {
          return listFilesRecursive(entryPath);
        }

        return [entryPath];
      })
    );

    return nested.flat();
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

export async function getLatestModifiedAt(paths: string[]): Promise<Date | undefined> {
  const timestamps = await Promise.all(
    paths.map(async (filePath) => {
      try {
        const info = await stat(filePath);
        return info.mtime;
      } catch {
        return undefined;
      }
    })
  );

  return timestamps
    .filter((value): value is Date => value instanceof Date)
    .sort((left, right) => right.getTime() - left.getTime())[0];
}
