import type { Series } from "@/data/catalog";

export const SORTS = {
  featured: "Featured",
  "title-asc": "Title A–Z",
  "title-desc": "Title Z–A",
} as const;
export type SortKey = keyof typeof SORTS;

export interface LibraryFilters {
  genre: string | null;
  sort: SortKey;
}

export const DEFAULT_FILTERS: LibraryFilters = { genre: null, sort: "featured" };

function isSortKey(value: string | null): value is SortKey {
  return value !== null && value in SORTS;
}

export function filtersFromParams(params: URLSearchParams, known: readonly string[]): LibraryFilters {
  const genre = params.get("genre");
  const sort = params.get("sort");
  return {
    genre: genre !== null && known.includes(genre) ? genre : null,
    sort: isSortKey(sort) ? sort : "featured",
  };
}

export function filtersToParams(filters: LibraryFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.genre) params.set("genre", filters.genre);
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  return params;
}

export function applyFilters(catalog: Series[], filters: LibraryFilters): Series[] {
  const matches = filters.genre ? catalog.filter((series) => series.genres.includes(filters.genre ?? "")) : catalog;
  if (filters.sort === "featured") return matches;
  const sorted = [...matches].sort((a, b) => a.title.localeCompare(b.title));
  return filters.sort === "title-desc" ? sorted.reverse() : sorted;
}
