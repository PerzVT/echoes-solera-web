import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { Shelf, ShelfItem } from "@/components/home/Shelf";
import { TopTen } from "@/components/home/TopTen";
import { WatchNow } from "@/components/home/WatchNow";
import { PlusRibbon } from "@/components/plus/PlusRibbon";
import { EpisodeTile } from "@/components/series/EpisodeTile";
import { genreHref } from "@/components/series/links";
import { PosterCard, POSTER_SIZES } from "@/components/series/PosterCard";
import { ProductCard } from "@/components/store/ProductCard";
import { flagshipSeries, genreRows, heroSeries, latestEpisodes, trendingSeries } from "@/data/catalog";
import { products } from "@/data/products";

const GENRE_ROW_MINIMUM = 4;

export default function HomePage() {
  return (
    <>
      <Hero items={heroSeries} />
      <PlusRibbon />
      <div className="pt-4">
        <WatchNow series={flagshipSeries} />

        <Shelf title="Latest episodes">
          {latestEpisodes(4).map(({ series, episode }) => (
            <ShelfItem key={`${series.slug}-${episode.id}`}>
              <EpisodeTile series={series} episode={episode} showSeries sizes={POSTER_SIZES} />
            </ShelfItem>
          ))}
        </Shelf>

        <TopTen series={trendingSeries} />

        {genreRows(GENRE_ROW_MINIMUM).map(({ genre, series }) => (
          <Shelf key={genre} title={genre} viewAllHref={genreHref(genre)}>
            {series.map((item) => (
              <ShelfItem key={item.slug}>
                <PosterCard series={item} />
              </ShelfItem>
            ))}
          </Shelf>
        ))}

        <section aria-labelledby="from-store" className="shell py-6 md:py-8">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 id="from-store" className="font-serif text-shelf font-semibold text-ink">
              From the store
            </h2>
            <Link href="/store" className="text-meta font-semibold text-secondary hover:text-ink">
              Shop all
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">
            {products.slice(0, 4).map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
