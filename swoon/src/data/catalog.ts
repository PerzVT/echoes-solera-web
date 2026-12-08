import raw from "./catalog.json";

export const LANGUAGES = ["English", "Korean", "Mandarin", "Spanish", "Japanese"] as const;

export type Language = (typeof LANGUAGES)[number];

export interface Episode {
  order: number;
  id: string;
  label: string;
  title?: string;
  displayNumber: string;
  isBonus: boolean;
  durationSeconds: number;
  video: string;
  poster: string;
  thumbnail: string;
  thumbnailAt: number;
  captions: string;
  upcoming?: boolean;
  unlocksOn?: string;
}

export type EpisodeAccess = "free" | "early" | "upcoming";

export interface Season {
  number: number;
  title: string;
  episodes: Episode[];
}

interface SeriesBase {
  slug: string;
  title: string;
  synopsis: string;
  genres: string[];
  language: Language;
  cover: string;
  backdrop: string;
  cardLine: string;
}

export interface FlagshipSeries extends SeriesBase {
  kind: "flagship";
  contentNote: string;
  seasons: Season[];
}

export interface PreviewSeries extends SeriesBase {
  kind: "preview";
}

export type Series = FlagshipSeries | PreviewSeries;

function oneOf<T extends string>(value: string, allowed: readonly T[], field: string): T {
  const match = allowed.find((candidate) => candidate === value);
  if (match === undefined) throw new Error(`Unexpected ${field}: ${value}`);
  return match;
}

function required<T>(value: T | undefined, field: string, slug: string): T {
  if (value === undefined) throw new Error(`${slug} is missing ${field}`);
  return value;
}

type RawSeries = (typeof raw.series)[number];

function parseSeries(entry: RawSeries): Series {
  const base: SeriesBase = {
    slug: entry.slug,
    title: entry.title,
    synopsis: entry.synopsis,
    genres: entry.genres,
    language: oneOf(entry.language, LANGUAGES, "language"),
    cover: entry.cover,
    backdrop: entry.backdrop,
    cardLine: required(entry.cardLine, "cardLine", entry.slug),
  };
  if (entry.kind === "flagship") {
    return {
      ...base,
      kind: "flagship",
      contentNote: required(entry.contentNote, "contentNote", entry.slug),
      seasons: required(entry.seasons, "seasons", entry.slug),
    };
  }
  if (entry.kind === "preview") {
    return { ...base, kind: "preview" };
  }
  throw new Error(`Unknown series kind for ${entry.slug}`);
}

export const allSeries: Series[] = raw.series.map(parseSeries);

const bySlug = new Map(allSeries.map((series) => [series.slug, series]));

export function getSeries(slug: string): Series | undefined {
  return bySlug.get(slug);
}

function seriesFor(slugs: readonly string[]): Series[] {
  return slugs.map((slug) => {
    const series = bySlug.get(slug);
    if (!series) throw new Error(`Unknown series in catalogue order: ${slug}`);
    return series;
  });
}

export const heroSeries: Series[] = seriesFor(raw.heroOrder);

export const trendingSeries: Series[] = seriesFor(raw.trending);

export const flagshipSeries: FlagshipSeries[] = allSeries.filter(
  (series): series is FlagshipSeries => series.kind === "flagship",
);

export const genres: string[] = [...new Set(allSeries.flatMap((series) => series.genres))];

export function isWatchable(series: Series): series is FlagshipSeries {
  return series.kind === "flagship";
}

export function seriesInGenre(genre: string, except?: string): Series[] {
  const matches = allSeries.filter((series) => series.genres.includes(genre) && series.slug !== except);
  return [...matches.filter(isWatchable), ...matches.filter((series) => !isWatchable(series))];
}

export function genreRows(minimum: number): { genre: string; series: Series[] }[] {
  return genres
    .map((genre) => ({ genre, series: seriesInGenre(genre) }))
    .filter((row) => row.series.length >= minimum)
    .sort((a, b) => b.series.length - a.series.length);
}

export function relatedSeries(series: Series, limit = 12): Series[] {
  const shared = (other: Series) => other.genres.filter((genre) => series.genres.includes(genre)).length;
  return allSeries
    .filter((other) => other.slug !== series.slug && shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a) || Number(isWatchable(b)) - Number(isWatchable(a)))
    .slice(0, limit);
}

export function episodesOf(series: FlagshipSeries): Episode[] {
  return series.seasons.flatMap((season) => season.episodes);
}

export function episodeTitle(episode: Episode): string {
  return episode.title ?? episode.label;
}

export function episodeAccess(series: FlagshipSeries, episode: Episode): EpisodeAccess {
  if (episode.upcoming) return "upcoming";
  const released = episodesOf(series).filter((item) => !item.upcoming);
  return released.at(-1)?.order === episode.order ? "early" : "free";
}

export function getEpisode(series: FlagshipSeries, order: number): Episode | undefined {
  return episodesOf(series).find((episode) => episode.order === order);
}

export function latestEpisodes(perSeries: number): { series: FlagshipSeries; episode: Episode }[] {
  const lists = flagshipSeries.map((series) => episodesOf(series).slice(-perSeries).reverse());
  const rows: { series: FlagshipSeries; episode: Episode }[] = [];
  for (let i = 0; i < perSeries; i += 1) {
    flagshipSeries.forEach((series, index) => {
      const episode = lists[index]?.[i];
      if (episode) rows.push({ series, episode });
    });
  }
  return rows;
}
