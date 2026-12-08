"use client";

import { Pause, Play } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { seriesHref, watchHref } from "@/components/series/links";
import { MediaImage } from "@/components/ui/MediaImage";
import { buttonStyles } from "@/components/ui/styles";
import { ComingSoonBadge } from "@/components/ui/Tags";
import { isWatchable, type Series } from "@/data/catalog";

const KEY_STEP: Record<string, (index: number, count: number) => number> = {
  ArrowRight: (index) => index + 1,
  ArrowDown: (index) => index + 1,
  ArrowLeft: (index) => index - 1,
  ArrowUp: (index) => index - 1,
  Home: () => 0,
  End: (_, count) => count - 1,
};

export function Hero({ items }: { items: Series[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = items[index] ?? items[0];
  if (!current) return null;

  const select = (next: number) => {
    const wrapped = (next + items.length) % items.length;
    setIndex(wrapped);
    thumbs.current[wrapped]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = KEY_STEP[event.key];
    if (!step) return;
    event.preventDefault();
    select(step(index, items.length));
  };

  const nearby = (i: number) => Math.abs(i - index) <= 1 || Math.abs(i - index) === items.length - 1;

  return (
    <section
      aria-label="Featured series"
      className="relative -mt-16 h-[600px] overflow-hidden bg-canvas md:h-[clamp(560px,72vh,880px)]"
    >
      {items.map((series, i) =>
        nearby(i) ? (
          <div
            key={series.slug}
            aria-hidden
            className={`absolute inset-x-0 top-0 h-[56%] transition-opacity duration-300 ease-dissolve md:inset-y-0 md:left-auto md:right-0 md:aspect-video md:h-full md:max-w-[min(100%,1600px)] md:art-fade-left ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <MediaImage
              src={series.backdrop}
              alt=""
              fill
              quality={90}
              priority={i === 0}
              sizes="(min-width: 768px) 1600px, 100vw"
              className="object-cover object-[72%_20%] md:object-center"
            />
          </div>
        ) : null,
      )}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-canvas/80 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-canvas via-canvas/90 to-transparent md:h-40 md:via-canvas/0" />

      <div className="shell relative flex h-full flex-col justify-end pb-8 md:pb-20">
        <div className="max-w-[600px]">
          {isWatchable(current) ? null : (
            <div className="mb-4">
              <ComingSoonBadge />
            </div>
          )}
          <h1 className="font-serif text-hero font-semibold text-ink [text-wrap:balance]">{current.title}</h1>
          <p className="mt-4 line-clamp-2 text-body text-ink/90 md:text-lg md:leading-7">{current.cardLine}</p>
          <div className="mt-7">
            {isWatchable(current) ? (
              <Link href={watchHref(current)} className={`${buttonStyles.primary} min-h-12 px-6`}>
                <Play aria-hidden className="size-4 fill-current" />
                Watch episode 1
              </Link>
            ) : (
              <Link href={seriesHref(current)} className={`${buttonStyles.overlay} min-h-12 px-6`}>
                Series details
              </Link>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-end gap-3 md:absolute md:bottom-20 md:right-[clamp(16px,4vw,64px)] md:mt-0">
          <p className="sr-only" aria-live="polite">
            {current.title}
          </p>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Resume featured series rotation" : "Pause featured series rotation"}
            className="hidden size-11 shrink-0 place-items-center rounded-full border border-ink/25 bg-canvas/70 text-ink backdrop-blur-md hover:bg-raised motion-safe:grid"
          >
            {paused ? (
              <Play aria-hidden className="size-4 translate-x-px fill-current" />
            ) : (
              <Pause aria-hidden className="size-4 fill-current" />
            )}
          </button>
          <div
            role="radiogroup"
            aria-label="Choose a featured series"
            onKeyDown={onKeyDown}
            className="group/strip flex h-[132px] items-stretch gap-1.5 md:h-[300px] md:gap-2 xl:h-[340px]"
          >
            {items.map((series, i) => {
              const selected = i === index;
              return (
                <button
                  key={series.slug}
                  ref={(node) => {
                    thumbs.current[i] = node;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={series.title}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  className={`group relative h-full overflow-hidden rounded-thumb shadow-[0_12px_32px_rgb(0_0_0/0.55)] transition-[width] duration-500 ease-dissolve ${
                    selected
                      ? "w-[88px] ring-2 ring-ink md:w-[200px] xl:w-[227px]"
                      : "w-9 outline outline-1 -outline-offset-1 outline-ink/25 hover:w-14 md:w-14 md:hover:w-20"
                  }`}
                >
                  <MediaImage
                    src={series.cover}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 230px, (min-width: 768px) 200px, 90px"
                    className="object-cover"
                  />
                  {selected ? (
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-ink/25">
                      <span
                        key={`${series.slug}-${index}`}
                        onAnimationEnd={() => setIndex((index + 1) % items.length)}
                        className={`block h-full origin-left scale-x-0 bg-action motion-safe:animate-[hero-progress_8s_linear_forwards] group-hover/strip:[animation-play-state:paused] ${
                          paused ? "[animation-play-state:paused]" : ""
                        }`}
                      />
                    </span>
                  ) : (
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-canvas/70 to-canvas/20 transition-opacity group-hover:opacity-40"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
