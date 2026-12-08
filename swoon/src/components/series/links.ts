import type { Series } from "@/data/catalog";

export function seriesHref(series: Series): string {
  return `/series/${series.slug}`;
}

export function watchHref(series: Series, order = 1): string {
  return `/watch/${series.slug}/${order}`;
}

export function genreHref(genre: string): string {
  return `/library?genre=${encodeURIComponent(genre)}`;
}
