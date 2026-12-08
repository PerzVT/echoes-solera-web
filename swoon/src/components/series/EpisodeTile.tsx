"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import { useViewer } from "@/context/viewer";
import { episodeAccess, episodeTitle, type Episode, type FlagshipSeries } from "@/data/catalog";
import { UnlocksIn } from "@/components/plus/UnlocksIn";
import { mediaUrl } from "@/lib/media";
import { watchHref } from "./links";

const PREVIEW_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function EpisodeTile({
  series,
  episode,
  showSeries = false,
  sizes,
}: {
  series: FlagshipSeries;
  episode: Episode;
  showSeries?: boolean;
  sizes: string;
}) {
  const { openPlusPrompt } = useViewer();
  const access = episodeAccess(series, episode);
  const [previewing, setPreviewing] = useState(false);
  const title = episodeTitle(episode);

  const startPreview = () => {
    if (access === "free" && window.matchMedia(PREVIEW_QUERY).matches) setPreviewing(true);
  };

  const media = (
    <div className="relative aspect-[9/16] overflow-hidden rounded-thumb bg-surface outline outline-1 -outline-offset-1 outline-line [clip-path:inset(0_round_var(--radius-thumb))] transition-[outline-color] group-hover:outline-ink group-focus-visible:outline-ink">
      <MediaImage
        src={episode.thumbnail}
        alt=""
        fill
        sizes={sizes}
        className={`object-cover ${access === "early" ? "grayscale" : ""}`}
      />
      {previewing ? (
        <video
          src={mediaUrl(episode.video)}
          muted
          playsInline
          autoPlay
          loop
          preload="auto"
          aria-hidden
          onLoadedMetadata={(event) => {
            event.currentTarget.currentTime = episode.thumbnailAt;
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      {access === "early" ? (
        <span className="absolute left-2 top-2 inline-flex h-7 items-center gap-1.5 rounded-full bg-canvas/80 px-2.5 text-badge font-semibold text-ink backdrop-blur">
          <Lock aria-hidden className="size-3.5" />
          <UnlocksIn date={episode.unlocksOn} />
        </span>
      ) : null}
    </div>
  );

  const caption: ReactNode = (
    <>
      <span className="mt-3 line-clamp-2 block text-card font-semibold text-ink">{title}</span>
      <span className="mt-0.5 line-clamp-1 block text-meta text-secondary">{showSeries ? series.title : episode.label}</span>
    </>
  );

  if (access === "early") {
    return (
      <button
        type="button"
        onClick={() => openPlusPrompt({ seriesTitle: series.title, title, label: episode.label, unlocksOn: episode.unlocksOn })}
        className="group block w-full rounded-thumb text-left"
      >
        {media}
        {caption}
      </button>
    );
  }

  return (
    <Link
      href={watchHref(series, episode.order)}
      onPointerEnter={startPreview}
      onPointerLeave={() => setPreviewing(false)}
      className="group block rounded-thumb"
    >
      {media}
      {caption}
    </Link>
  );
}
