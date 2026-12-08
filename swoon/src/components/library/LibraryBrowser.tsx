"use client";

import { ChevronDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { PosterCard } from "@/components/series/PosterCard";
import { buttonStyles } from "@/components/ui/styles";
import { allSeries, genres } from "@/data/catalog";
import {
  applyFilters,
  DEFAULT_FILTERS,
  filtersFromParams,
  filtersToParams,
  SORTS,
  type LibraryFilters,
  type SortKey,
} from "@/lib/library-filter";

const SORT_KEYS = Object.keys(SORTS) as SortKey[];

function isSortKey(value: string): value is SortKey {
  return value in SORTS;
}

const tabStyles = (selected: boolean) =>
  `inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-meta font-semibold transition-colors ${
    selected ? "bg-raised-hover text-ink" : "text-secondary hover:text-ink"
  }`;

export function LibraryBrowser() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = filtersFromParams(new URLSearchParams(params.toString()), genres);
  const results = applyFilters(allSeries, filters);
  const tabs = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const group = tabs.current;
    const selected = group?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!group || !selected) return;
    const overflowLeft = selected.offsetLeft < group.scrollLeft;
    const overflowRight = selected.offsetLeft + selected.offsetWidth > group.scrollLeft + group.clientWidth;
    if (overflowLeft || overflowRight) group.scrollLeft = selected.offsetLeft - 16;
  }, [filters.genre]);

  const update = (next: Partial<LibraryFilters>) => {
    const query = filtersToParams({ ...filters, ...next }).toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <div className="shell pb-8">
      <div className="sticky top-16 z-30 -mx-[clamp(16px,4vw,64px)] bg-canvas/90 px-[clamp(16px,4vw,64px)] py-3 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div
            ref={tabs}
            role="group"
            aria-label="Genre"
            className="scrollbar-none relative -ml-[clamp(16px,4vw,64px)] flex min-w-0 flex-1 items-center gap-1 overflow-x-auto pl-[clamp(16px,4vw,64px)] md:ml-0 md:pl-0"
          >
            {[null, ...genres].map((genre) => (
              <button
                key={genre ?? "all"}
                type="button"
                aria-pressed={filters.genre === genre}
                onClick={() => update({ genre })}
                className={tabStyles(filters.genre === genre)}
              >
                {genre ?? "All"}
              </button>
            ))}
          </div>
          <label className="relative flex shrink-0 items-center">
            <span className="sr-only">Sort by</span>
            <select
              value={filters.sort}
              onChange={(event) => {
                if (isSortKey(event.target.value)) update({ sort: event.target.value });
              }}
              className="min-h-11 appearance-none bg-transparent py-0 pl-2 pr-7 text-meta font-semibold text-secondary hover:text-ink"
            >
              {SORT_KEYS.map((key) => (
                <option key={key} value={key} className="bg-raised text-ink">
                  {SORTS[key]}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute right-1 top-1/2 size-4 -translate-y-1/2 text-secondary" />
          </label>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {results.length === 1 ? "1 series shown" : `${results.length} series shown`}
      </p>

      {results.length === 0 ? (
        <div className="space-y-4 py-16 text-center">
          <p className="text-body text-ink">No series in this genre yet.</p>
          <button type="button" onClick={() => update(DEFAULT_FILTERS)} className={buttonStyles.primary}>
            Show all series
          </button>
        </div>
      ) : (
        <ul className="poster-grid pt-6">
          {results.map((series) => (
            <li key={series.slug} className="min-w-0">
              <PosterCard series={series} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
