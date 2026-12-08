import { PosterCard } from "@/components/series/PosterCard";
import type { Series } from "@/data/catalog";
import { Shelf } from "./Shelf";

const TOP_TEN_SIZES = "(min-width: 1536px) 360px, (min-width: 1024px) 24vw, (min-width: 640px) 36vw, 52vw";

export function TopTen({ series }: { series: Series[] }) {
  return (
    <Shelf title="Top 10">
      {series.slice(0, 10).map((item, index) => (
        <li key={item.slug} className="top10-item relative snap-start">
          <span
            aria-hidden
            className="outline-numeral absolute bottom-0 left-0 font-sans text-[62cqw] font-extrabold leading-[0.9] tracking-tighter"
          >
            {index + 1}
          </span>
          <div className="relative ml-[28.5%]">
            <PosterCard series={item} sizes={TOP_TEN_SIZES} />
          </div>
        </li>
      ))}
    </Shelf>
  );
}
