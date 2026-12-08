import { MediaImage } from "@/components/ui/MediaImage";
import { flagshipSeries } from "@/data/catalog";

const PLACEMENT = [
  "left-0 top-[14%] h-[72%] -rotate-[5deg] opacity-80",
  "left-1/2 top-0 z-10 h-full -translate-x-1/2",
  "right-0 top-[14%] h-[72%] rotate-[5deg] opacity-80",
];

export function PlusCovers({ className = "" }: { className?: string }) {
  const covers = [flagshipSeries[1], flagshipSeries[0], flagshipSeries[2]].filter((series) => series !== undefined);
  return (
    <div aria-hidden className={`relative aspect-[5/4] ${className}`}>
      <div className="absolute inset-[8%] rounded-full bg-gold/25 blur-3xl" />
      {covers.map((series, i) => (
        <div
          key={series.slug}
          className={`absolute aspect-[2/3] overflow-hidden rounded-thumb shadow-[0_24px_48px_rgb(0_0_0/0.6)] outline outline-1 -outline-offset-1 outline-ink/20 ${PLACEMENT[i]}`}
        >
          <MediaImage src={series.cover} alt="" fill sizes="(min-width: 768px) 320px, 40vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}
