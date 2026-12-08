import { Play } from "lucide-react";
import Link from "next/link";
import { watchHref } from "@/components/series/links";
import { MediaImage } from "@/components/ui/MediaImage";
import type { FlagshipSeries } from "@/data/catalog";

export function WatchNow({ series }: { series: FlagshipSeries[] }) {
  return (
    <section aria-labelledby="watch-now" className="shell py-6 md:py-8">
      <h2 id="watch-now" className="mb-4 font-serif text-shelf font-semibold text-ink">
        Watch now
      </h2>
      <ul className="scrollbar-none -mx-[clamp(16px,4vw,64px)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(16px,4vw,64px)] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
        {series.map((item) => (
          <li key={item.slug} className="w-[86vw] max-w-[520px] shrink-0 snap-start lg:w-auto lg:max-w-none">
            <Link
              href={watchHref(item)}
              className="group relative isolate block aspect-video overflow-hidden rounded-insert bg-surface outline outline-1 -outline-offset-1 outline-line [clip-path:inset(0_round_var(--radius-insert))] hover:outline-ink"
            >
              <MediaImage
                src={item.backdrop}
                alt=""
                fill
                quality={90}
                sizes="(min-width: 1024px) 34vw, 86vw"
                className="object-cover transition-transform duration-500 ease-dissolve group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                <h3 className="min-w-0 font-serif text-[1.75rem] font-semibold leading-8 text-ink [text-wrap:balance]">
                  {item.title}
                </h3>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-action text-on-action transition-colors group-hover:bg-action-hover">
                  <Play aria-hidden className="size-5 translate-x-px fill-current" />
                  <span className="sr-only">Watch episode 1</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
