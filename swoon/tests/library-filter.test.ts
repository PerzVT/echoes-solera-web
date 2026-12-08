import { describe, expect, it } from "vitest";
import { allSeries, genres } from "@/data/catalog";
import { genreHref } from "@/components/series/links";
import { applyFilters, DEFAULT_FILTERS, filtersFromParams, filtersToParams } from "@/lib/library-filter";

describe("library filters", () => {
  it("round-trips through the query string and drops defaults", () => {
    const filters = { genre: "Fantasy", sort: "title-desc" as const };
    const params = filtersToParams(filters);
    expect(params.toString()).toBe("genre=Fantasy&sort=title-desc");
    expect(filtersFromParams(params, genres)).toEqual(filters);
    expect(filtersToParams(DEFAULT_FILTERS).toString()).toBe("");
  });

  it("reads the genre a View all link puts in the URL", () => {
    const genre = "Dark Romance";
    const query = genreHref(genre).split("?")[1] ?? "";
    expect(filtersFromParams(new URLSearchParams(query), genres).genre).toBe(genre);
  });

  it("ignores an unknown genre or sort", () => {
    expect(filtersFromParams(new URLSearchParams("genre=Western&sort=newest"), genres)).toEqual(DEFAULT_FILTERS);
  });

  it("keeps only series in the selected genre", () => {
    const [genre] = genres;
    if (!genre) throw new Error("catalog needs a genre");
    const matches = applyFilters(allSeries, { ...DEFAULT_FILTERS, genre });
    expect(matches.length).toBeGreaterThan(0);
    expect(matches.every((series) => series.genres.includes(genre))).toBe(true);
  });

  it("sorts by title in both directions and keeps catalog order when featured", () => {
    const ascending = applyFilters(allSeries, { ...DEFAULT_FILTERS, sort: "title-asc" }).map((series) => series.title);
    expect(ascending).toEqual([...ascending].sort((a, b) => a.localeCompare(b)));
    expect(applyFilters(allSeries, { ...DEFAULT_FILTERS, sort: "title-desc" }).map((series) => series.title)).toEqual(
      [...ascending].reverse(),
    );
    expect(applyFilters(allSeries, DEFAULT_FILTERS)).toEqual(allSeries);
  });
});
