"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";

export function Shelf({
  title,
  viewAllHref,
  viewAllLabel = "View all",
  children,
}: {
  title: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  children: ReactNode;
}) {
  const scroller = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const headingId = useId();

  const measure = useCallback(() => {
    const node = scroller.current;
    if (!node) return;
    setEdges({
      start: node.scrollLeft <= 4,
      end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [measure]);

  const page = (direction: 1 | -1) => {
    const node = scroller.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * node.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "absolute top-[calc(50%-1.75rem)] z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-canvas/90 text-ink shadow-lg backdrop-blur hover:bg-raised md:grid";

  return (
    <section aria-labelledby={headingId} className="shell py-6 md:py-8">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 id={headingId} className="font-serif text-shelf font-semibold text-ink">
          {title}
        </h2>
        {viewAllHref ? (
          <Link
            href={viewAllHref}
            aria-label={`${viewAllLabel}, ${title}`}
            className="inline-flex items-center gap-1 text-meta font-semibold text-secondary hover:text-ink"
          >
            {viewAllLabel}
            <ChevronRight aria-hidden className="size-4" />
          </Link>
        ) : null}
      </div>
      <div className="relative">
        <ul
          ref={scroller}
          onScroll={measure}
          className="scrollbar-none poster-track flex snap-x snap-mandatory overflow-x-auto"
        >
          {children}
        </ul>
        {edges.start ? null : (
          <button type="button" onClick={() => page(-1)} className={`${arrow} -left-5`} aria-label={`Scroll ${title} back`}>
            <ChevronLeft aria-hidden className="size-5" />
          </button>
        )}
        {edges.end ? null : (
          <button type="button" onClick={() => page(1)} className={`${arrow} -right-5`} aria-label={`Scroll ${title} forward`}>
            <ChevronRight aria-hidden className="size-5" />
          </button>
        )}
      </div>
    </section>
  );
}

export function ShelfItem({ children }: { children: ReactNode }) {
  return <li className="poster-item snap-start">{children}</li>;
}
