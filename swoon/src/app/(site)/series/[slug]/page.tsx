import { Play } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shelf, ShelfItem } from "@/components/home/Shelf";
import { WatchNow } from "@/components/home/WatchNow";
import { EpisodeTile } from "@/components/series/EpisodeTile";
import { genreHref, watchHref } from "@/components/series/links";
import { PosterCard } from "@/components/series/PosterCard";
import { MediaImage } from "@/components/ui/MediaImage";
import { ComingSoonBadge, GenreTags } from "@/components/ui/Tags";
import { buttonStyles } from "@/components/ui/styles";
import {
  allSeries,
  episodesOf,
  flagshipSeries,
  getSeries,
  isWatchable,
  relatedSeries,
} from "@/data/catalog";
import { mediaUrl } from "@/lib/media";

interface SeriesPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return allSeries.map((series) => ({ slug: series.slug }));
}

export async function generateMetadata({ params }: SeriesPageProps): Promise<Metadata> {
  const series = getSeries((await params).slug);
  if (!series) return {};
  const images = [{ url: mediaUrl(series.cover), width: 1200, height: 1800, alt: series.title }];
  return {
    title: series.title,
    description: series.synopsis,
    openGraph: { title: series.title, description: series.synopsis, images },
    twitter: { card: "summary_large_image", images },
  };
}

const EPISODE_SIZES = "(min-width: 1536px) 160px, (min-width: 768px) 14vw, 30vw";

export default async function SeriesPage({ params }: SeriesPageProps) {
  const series = getSeries((await params).slug);
  if (!series) notFound();

  const watchable = isWatchable(series);
  const related = relatedSeries(series);

  return (
    <>
      <div className="relative">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[480px] overflow-hidden">
          <div className="art-fade-left absolute inset-y-0 right-0 aspect-video h-full max-w-full opacity-30">
            <MediaImage src={series.backdrop} alt="" fill quality={90} sizes="860px" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-canvas/30 via-canvas/70 to-canvas" />
        </div>

        <div className="shell relative pt-10">
          <div className="grid grid-cols-[120px_1fr] gap-x-5 gap-y-6 lg:grid-cols-[minmax(260px,340px)_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
            <div className="relative aspect-[2/3] self-start overflow-hidden rounded-insert bg-surface outline outline-1 -outline-offset-1 outline-line lg:row-span-2">
              <MediaImage
                src={series.cover}
                alt={`${series.title} cover`}
                fill
                priority
                sizes="(min-width: 1024px) 340px, 120px"
                className="object-cover"
              />
              {watchable ? (
                <Link
                  href={watchHref(series)}
                  aria-label={`Watch episode 1 of ${series.title}`}
                  className="absolute inset-0 grid place-items-center bg-canvas/0 transition-colors hover:bg-canvas/25"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-action text-on-action shadow-lg lg:size-16">
                    <Play aria-hidden className="size-5 translate-x-px fill-current lg:size-7" />
                  </span>
                </Link>
              ) : null}
            </div>

            <div className="min-w-0 space-y-3 self-end lg:self-start lg:pt-6">
              <h1 className="font-serif text-page font-semibold [text-wrap:balance]">{series.title}</h1>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {watchable ? null : <ComingSoonBadge />}
                <GenreTags genres={series.genres} />
              </div>
            </div>

            <div className="col-span-2 space-y-6 lg:col-span-1 lg:col-start-2">
              <p className="max-w-[65ch] text-body text-ink/90 md:text-lg md:leading-7">{series.synopsis}</p>
              {watchable ? (
                <>
                  <Link href={watchHref(series)} className={`${buttonStyles.primary} min-h-12 px-6`}>
                    <Play aria-hidden className="size-4 fill-current" />
                    Watch episode 1
                  </Link>
                  <p className="text-meta text-secondary">Content note: {series.contentNote}</p>
                </>
              ) : (
                <Link href={genreHref(series.genres[0] ?? "")} className={`${buttonStyles.secondary} min-h-12 px-6`}>
                  Browse {series.genres[0]} series
                </Link>
              )}
            </div>
          </div>

          {watchable ? (
            <section aria-labelledby="episodes" className="pt-12 md:pt-16">
              <h2 id="episodes" className="mb-4 font-serif text-shelf font-semibold text-ink">
                Episodes
              </h2>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-3 md:grid-cols-[repeat(auto-fill,minmax(132px,1fr))] md:gap-4">
                {episodesOf(series).map((episode) => (
                  <li key={episode.id}>
                    <EpisodeTile series={series} episode={episode} sizes={EPISODE_SIZES} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>

      <div className="pt-6">
        {related.length > 0 ? (
          <Shelf title="More like this">
            {related.map((item) => (
              <ShelfItem key={item.slug}>
                <PosterCard series={item} />
              </ShelfItem>
            ))}
          </Shelf>
        ) : null}
        {watchable ? null : <WatchNow series={flagshipSeries} />}
      </div>
    </>
  );
}
