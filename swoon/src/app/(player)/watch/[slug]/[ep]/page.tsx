import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WatchExperience } from "@/components/watch/WatchExperience";
import { episodesOf, episodeTitle, flagshipSeries, getEpisode, getSeries, isWatchable } from "@/data/catalog";

interface WatchPageProps {
  params: Promise<{ slug: string; ep: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return flagshipSeries.flatMap((series) =>
    episodesOf(series).map((episode) => ({ slug: series.slug, ep: String(episode.order) })),
  );
}

async function resolve(params: WatchPageProps["params"]) {
  const { slug, ep } = await params;
  const series = getSeries(slug);
  if (!series || !isWatchable(series)) return null;
  const episode = getEpisode(series, Number(ep));
  return episode ? { series, episode } : null;
}

export async function generateMetadata({ params }: WatchPageProps): Promise<Metadata> {
  const found = await resolve(params);
  return found ? { title: `${found.series.title}, ${episodeTitle(found.episode)}` } : {};
}

export default async function WatchPage({ params }: WatchPageProps) {
  const found = await resolve(params);
  if (!found) notFound();
  return <WatchExperience key={`${found.series.slug}/${found.episode.order}`} series={found.series} episode={found.episode} />;
}
