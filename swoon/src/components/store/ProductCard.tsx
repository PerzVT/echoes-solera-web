import Link from "next/link";
import { MediaImage } from "@/components/ui/MediaImage";
import { PRODUCT_CARD_SIZES, type Product } from "@/data/products";
import { formatCents } from "@/lib/format";

export function ProductCard({ product, headingLevel = "h2" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link href={`/store/${product.slug}`} className="group block rounded-thumb">
      <div className="relative aspect-square overflow-hidden rounded-thumb bg-surface outline outline-1 -outline-offset-1 outline-line [clip-path:inset(0_round_var(--radius-thumb))] transition-[outline-color] group-hover:outline-ink group-focus-visible:outline-ink">
        <MediaImage
          src={product.image}
          alt=""
          fill
          quality={90}
          sizes={PRODUCT_CARD_SIZES}
          className="object-cover transition-transform duration-300 ease-dissolve group-hover:scale-[1.03]"
        />
      </div>
      <Heading className="mt-3 line-clamp-2 text-card font-semibold text-ink">{product.name}</Heading>
      <p className="text-meta text-secondary">{product.tieIn}</p>
      <p className="tabular mt-1 text-body text-ink">{formatCents(product.priceCents)}</p>
    </Link>
  );
}
