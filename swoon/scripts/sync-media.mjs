import { copyFile, mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SERIES = ["second-chance", "gray-winter", "moonflower"];
const EXTENSIONS = new Set([".mp4", ".webp"]);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = process.env.SWOON_MEDIA_SOURCE;
if (!source) {
  console.error("Set SWOON_MEDIA_SOURCE to the folder holding gray-winter/, second-chance/ and moonflower/.");
  process.exit(1);
}
const target = path.join(root, "public", "media", "episodes");

async function sizeOf(file) {
  try {
    return (await stat(file)).size;
  } catch {
    return -1;
  }
}

async function syncSeries(slug) {
  const from = path.join(source, slug);
  const to = path.join(target, slug);
  await mkdir(to, { recursive: true });

  const entries = await readdir(from);
  let copied = 0;
  let current = 0;
  for (const name of entries.sort()) {
    if (!EXTENSIONS.has(path.extname(name).toLowerCase())) continue;
    const src = path.join(from, name);
    const dest = path.join(to, name);
    const [srcSize, destSize] = await Promise.all([sizeOf(src), sizeOf(dest)]);
    if (srcSize > 0 && srcSize === destSize) {
      current += 1;
      continue;
    }
    await copyFile(src, dest);
    copied += 1;
  }
  return { slug, copied, current };
}

try {
  await stat(source);
} catch {
  console.error(`Media source not found: ${source}`);
  console.error("Set SWOON_MEDIA_SOURCE to the folder holding second-chance/, gray-winter/ and moonflower/.");
  process.exit(1);
}

for (const slug of SERIES) {
  const { copied, current } = await syncSeries(slug);
  console.log(`${slug}: ${copied} copied, ${current} already current`);
}
