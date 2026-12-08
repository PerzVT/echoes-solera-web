import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { allSeries, episodesOf, flagshipSeries } from "@/data/catalog";
import { products } from "@/data/products";
import { mediaUrl } from "@/lib/media";
import { parseVtt } from "@/lib/vtt";

const root = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(root, "public");
const MEDIA_PATTERN = /\/media\/[A-Za-z0-9_\-./]+\.[a-z0-9]+/g;

function collectMediaPaths(value: unknown, into: Set<string>): Set<string> {
  if (typeof value === "string") {
    if (value.startsWith("/media/")) into.add(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectMediaPaths(item, into);
  } else if (typeof value === "object" && value !== null) {
    for (const item of Object.values(value)) collectMediaPaths(item, into);
  }
  return into;
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx|json)$/.test(entry.name) ? [full] : [];
  });
}

function sourceLiterals(): Set<string> {
  const found = new Set<string>();
  for (const file of sourceFiles(path.join(root, "src"))) {
    for (const match of readFileSync(file, "utf8").matchAll(MEDIA_PATTERN)) found.add(match[0]);
  }
  return found;
}

const referenced = collectMediaPaths([allSeries, products], new Set<string>());
for (const literal of sourceLiterals()) referenced.add(literal);

describe("media integrity", () => {
  it("finds the catalogue's media references", () => {
    expect(referenced.size).toBeGreaterThan(150);
  });

  const videosSynced = existsSync(path.join(publicDir, "media", "episodes", "gray-winter", "ep-01.mp4"));

  it(`resolves every referenced /media path to a non-empty file under public/${videosSynced ? "" : " (episode videos not synced, .mp4 skipped)"}`, () => {
    const checked = [...referenced].filter((mediaPath) => videosSynced || !mediaPath.endsWith(".mp4"));
    const missing = checked.filter((mediaPath) => {
      const file = path.join(publicDir, mediaPath);
      return !existsSync(file) || statSync(file).size === 0;
    });
    expect(missing, "Run `npm run media:sync` if only episode .mp4 files are missing").toEqual([]);
  });

  it("ships 16 playable episodes with a video and poster for each flagship series", () => {
    expect(flagshipSeries.map((series) => series.slug).sort()).toEqual([
      "gray-winter",
      "moonflower",
      "second-chance",
    ]);
    for (const series of flagshipSeries) {
      const episodes = episodesOf(series);
      expect(episodes).toHaveLength(16);
      expect(episodes.map((episode) => episode.order)).toEqual(
        Array.from({ length: 16 }, (_, index) => index + 1),
      );
      for (const episode of episodes) {
        expect(referenced.has(episode.video)).toBe(true);
        expect(referenced.has(episode.poster)).toBe(true);
        expect(referenced.has(episode.captions)).toBe(true);
      }
    }
  });

  it("ships a readable WebVTT caption file within each episode's running time", () => {
    for (const series of flagshipSeries) {
      for (const episode of episodesOf(series)) {
        expect(episode.captions, episode.id).toBe(episode.video.replace("/episodes/", "/captions/").replace(/\.mp4$/, ".vtt"));
        const file = path.join(publicDir, episode.captions);
        expect(existsSync(file), episode.captions).toBe(true);
        const cues = parseVtt(readFileSync(file, "utf8"));
        expect(cues.length, episode.captions).toBeGreaterThan(0);
        for (const cue of cues) {
          expect(cue.end, episode.captions).toBeGreaterThan(cue.start);
          expect(cue.start, episode.captions).toBeLessThan(episode.durationSeconds + 1);
        }
      }
    }
  });

  it("keeps bonus episodes labelled with their source numbers", () => {
    const labels = flagshipSeries.flatMap((series) =>
      episodesOf(series)
        .filter((episode) => episode.isBonus)
        .map((episode) => `${series.slug}:${episode.label}`),
    );
    expect(labels).toEqual([
      "gray-winter:Episode 7.5",
      "gray-winter:Episode 13.5",
      "second-chance:Episode 3.5",
      "second-chance:Episode 4.5",
      "moonflower:Episode 15.5",
    ]);
  });

  it("serves media from the CDN origin when one is configured", () => {
    expect(mediaUrl("/media/series/moonflower/cover.webp", "")).toBe("/media/series/moonflower/cover.webp");
    expect(mediaUrl("/media/series/moonflower/cover.webp", "https://cdn.example.com/swoon/")).toBe(
      "https://cdn.example.com/swoon/media/series/moonflower/cover.webp",
    );
    expect(() => mediaUrl("/other/file.png", "")).toThrow();
  });
});
