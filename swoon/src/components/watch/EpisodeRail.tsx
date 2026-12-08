import { ArrowLeft, Clock, Lock, Pause, Play } from "lucide-react";
import Link from "next/link";
import { seriesHref } from "@/components/series/links";
import { MediaImage } from "@/components/ui/MediaImage";
import { episodeAccess, episodesOf, episodeTitle, type Episode, type FlagshipSeries } from "@/data/catalog";
import { UnlocksIn } from "@/components/plus/UnlocksIn";

function RowState({ series, episode, current, playing }: { series: FlagshipSeries; episode: Episode; current: boolean; playing: boolean }) {
  if (current) return <span className="font-semibold text-action-hover">{playing ? "Playing" : "Paused"}</span>;
  const access = episodeAccess(series, episode);
  if (access === "early") return <span><UnlocksIn date={episode.unlocksOn} /></span>;
  if (access === "upcoming") return <span>Coming soon</span>;
  return null;
}

function RowIcon({ series, episode, current, playing }: { series: FlagshipSeries; episode: Episode; current: boolean; playing: boolean }) {
  const className = "size-4 shrink-0 text-ink";
  if (current) return playing ? <Pause aria-hidden className={`${className} fill-current`} /> : <Play aria-hidden className={`${className} fill-current`} />;
  const access = episodeAccess(series, episode);
  if (access === "early") return <Lock aria-hidden className={className} />;
  if (access === "upcoming") return <Clock aria-hidden className={className} />;
  return <Play aria-hidden className={`${className} fill-current`} />;
}

export function EpisodeRail({
  series,
  episode,
  playing,
  onSelect,
}: {
  series: FlagshipSeries;
  episode: Episode;
  playing: boolean;
  onSelect: (target: Episode) => void;
}) {
  return (
    <div className="px-5 pb-8 lg:px-6">
      <div className="flex items-center gap-3 border-b border-line py-4 lg:py-5">
        <Link
          href={seriesHref(series)}
          aria-label={`Back to ${series.title}`}
          className="-ml-2 grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-raised"
        >
          <ArrowLeft aria-hidden className="size-5" />
        </Link>
        <div className="min-w-0">
          <h1 className="truncate text-body font-semibold text-ink">{episodeTitle(episode)}</h1>
          <p className="text-badge text-secondary">{episode.label}</p>
        </div>
      </div>

      <p className="pt-6 font-serif text-shelf font-semibold tracking-wide text-ink [font-variant-caps:small-caps]">{series.title}</p>
      <h2 className="mt-5 border-b border-line pb-2 text-card font-semibold text-ink">Episodes</h2>

      <ol aria-label={`${series.title} episodes`} className="space-y-2 pt-4">
        {episodesOf(series).map((item) => {
          const current = item.order === episode.order;
          const access = episodeAccess(series, item);
          const upcoming = access === "upcoming";
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item)}
                disabled={upcoming}
                aria-current={current ? "true" : undefined}
                className={`relative flex w-full items-center gap-3 rounded-control border p-2.5 text-left transition-colors disabled:cursor-default ${
                  current ? "border-line bg-raised pl-6" : "border-transparent bg-canvas hover:bg-raised"
                }`}
              >
                {current ? <span aria-hidden className="absolute inset-y-4 left-2.5 w-1 rounded-full bg-action" /> : null}
                <span className="relative aspect-[9/16] w-9 shrink-0 overflow-hidden rounded-thumb bg-surface">
                  <MediaImage
                    src={item.thumbnail}
                    alt=""
                    fill
                    sizes="72px"
                    className={`object-cover ${access === "early" ? "grayscale" : ""}`}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-meta font-semibold text-ink">{episodeTitle(item)}</span>
                  <span className="mt-0.5 flex gap-3 text-badge text-secondary">
                    <span>{item.label}</span>
                    <RowState series={series} episode={item} current={current} playing={playing} />
                  </span>
                </span>
                <RowIcon series={series} episode={item} current={current} playing={playing} />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
