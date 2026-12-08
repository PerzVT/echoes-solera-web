"use client";

import { ZoomIn } from "lucide-react";
import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { MediaImage } from "@/components/ui/MediaImage";
import { PRODUCT_HERO_SIZES, SINGLE_EDITION, type Product, type ProductImage } from "@/data/products";
import { formatCents } from "@/lib/format";
import { BuyOnRedbubble } from "./Redbubble";

function photosOf(product: Product): ProductImage[] {
  return [{ label: "Front", src: product.image }, ...product.gallery];
}

export function ProductDetail({ product }: { product: Product }) {
  const photos = photosOf(product);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const photo = photos[photoIndex] ?? photos[0];
  const options = product.variants.filter((variant) => variant !== SINGLE_EDITION);

  return (
    <div className="grid gap-8 pb-8 pt-6 lg:grid-cols-[minmax(0,640px)_minmax(0,1fr)] lg:gap-16 lg:pt-10 xl:gap-24">
      <div className="order-2 space-y-4 lg:order-1">
        <div className="relative aspect-square overflow-hidden rounded-insert bg-surface outline outline-1 -outline-offset-1 outline-line">
          {photo ? (
            <>
              <MediaImage
                src={photo.src}
                alt={`${product.name}: ${photo.label}`}
                fill
                priority
                quality={90}
                sizes={PRODUCT_HERO_SIZES}
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="absolute bottom-3 right-3 inline-flex min-h-11 items-center gap-2 rounded-control bg-canvas/75 px-3 text-meta font-semibold text-ink backdrop-blur hover:bg-raised"
              >
                <ZoomIn aria-hidden className="size-4" />
                View larger
              </button>
            </>
          ) : null}
        </div>

        {photos.length > 1 ? (
          <ul className="scrollbar-none flex gap-3 overflow-x-auto" aria-label="Photos">
            {photos.map((item, index) => (
              <li key={item.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setPhotoIndex(index)}
                  aria-pressed={index === photoIndex}
                  aria-label={item.label}
                  className={`relative block size-20 overflow-hidden rounded-thumb border-2 ${
                    index === photoIndex ? "border-ink" : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <MediaImage src={item.src} alt="" fill quality={90} sizes="160px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="order-1 space-y-6 lg:order-2">
        <div className="space-y-2">
          <p className="text-meta text-secondary">{product.tieIn}</p>
          <h1 className="font-serif text-page font-semibold [text-wrap:balance]">{product.name}</h1>
          <p className="tabular text-shelf font-semibold">{formatCents(product.priceCents)}</p>
        </div>
        <p className="text-body text-ink/85">{product.description}</p>
        {options.length > 1 ? (
          <p className="text-meta text-secondary">
            Sizes: <span className="text-ink">{options.join(", ")}</span>
          </p>
        ) : options[0] ? (
          <p className="text-meta text-ink">{options[0]}</p>
        ) : null}
        <BuyOnRedbubble productName={product.name} className="w-full" />
      </div>

      <Dialog
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        title={photo ? `${product.name}: ${photo.label}` : product.name}
        className="w-[min(1100px,calc(100vw-32px))]"
      >
        {photo ? (
          <div className="relative mt-2 h-[min(75dvh,800px)] w-full overflow-hidden rounded-control bg-canvas">
            <MediaImage
              src={photo.src}
              alt={`${product.name}: ${photo.label}`}
              fill
              quality={90}
              sizes="1100px"
              className="object-contain"
            />
          </div>
        ) : null}
      </Dialog>
    </div>
  );
}
