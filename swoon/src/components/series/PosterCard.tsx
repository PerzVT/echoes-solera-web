import Link from "next/link";
import { MediaImage } from "@/components/ui/MediaImage";
import type { Series } from "@/data/catalog";
import { seriesHref } from "./links";

export const POSTER_SIZES = "(min-width: 1536px) 320px, (min-width: 1024px) 22vw, (min-width: 640px) 32vw, 46vw";

export function PosterCard({ series, sizes = POSTER_SIZES }: { series: Series; sizes?: string }) {
  return (
    <Link href={seriesHref(series)} className="group block rounded-thumb">
      <div className="relative aspect-[2/3] overflow-hidden rounded-thumb bg-surface outline outline-1 -outline-offset-1 outline-line [clip-path:inset(0_round_var(--radius-thumb))] transition-[outline-color] group-hover:outline-ink group-focus-visible:outline-ink">
        <MediaImage
          src={series.cover}
          alt={series.title}
          fill
          quality={90}
          sizes={sizes}
          className="object-cover transition-transform duration-300 ease-dissolve group-hover:scale-[1.03]"
        />
      </div>
    </Link>
  );
}
