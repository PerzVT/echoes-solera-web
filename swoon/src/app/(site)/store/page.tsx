import type { Metadata } from "next";
import Link from "next/link";
import { StoreGrid } from "@/components/store/StoreGrid";
import { MediaImage } from "@/components/ui/MediaImage";
import { buttonStyles } from "@/components/ui/styles";
import { getProduct } from "@/data/products";
import { formatCents } from "@/lib/format";

export const metadata: Metadata = { title: "Store" };

const FEATURED_SLUG = "moonflower-charm";

export default function StorePage() {
  const featured = getProduct(FEATURED_SLUG);
  if (!featured) throw new Error(`Featured product ${FEATURED_SLUG} is missing`);

  return (
    <StoreGrid
      masthead={
        <section
          aria-label="Featured item"
          className="grid overflow-hidden rounded-insert border border-line bg-surface md:h-[280px] md:grid-cols-[minmax(0,1fr)_280px]"
        >
          <div className="relative aspect-square md:order-2 md:aspect-auto">
            <MediaImage src={featured.image} alt={featured.name} fill priority quality={90} sizes="(min-width: 768px) 420px, 150vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center gap-2 p-6 md:order-1 md:p-10">
            <p className="text-meta text-secondary">{featured.tieIn}</p>
            <h2 className="font-serif text-[2.25rem] font-semibold leading-10 text-ink [text-wrap:balance]">{featured.name}</h2>
            <p className="tabular text-body text-ink">{formatCents(featured.priceCents)}</p>
            <Link href={`/store/${featured.slug}`} className={`${buttonStyles.secondary} mt-3 w-fit`}>
              View item
            </Link>
          </div>
        </section>
      }
    />
  );
}
