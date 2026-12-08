"use client";

import { useState, type ReactNode } from "react";
import { chipStyles } from "@/components/ui/styles";
import { CATEGORIES, products, type Category } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function StoreGrid({ masthead }: { masthead: ReactNode }) {
  const [category, setCategory] = useState<Category | "All">("All");
  const visible = category === "All" ? products : products.filter((product) => product.category === category);

  return (
    <div className="shell pt-4">
      <div className="flex flex-col gap-4 pb-6 pt-8 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="font-serif text-page font-semibold">Store</h1>
        <div
          className="scrollbar-none -mx-[clamp(16px,4vw,64px)] flex gap-2 overflow-x-auto px-[clamp(16px,4vw,64px)] lg:mx-0 lg:px-0"
          role="group"
          aria-label="Category"
        >
          {(["All", ...CATEGORIES] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={chipStyles(category === item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {masthead}
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 pt-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 2xl:grid-cols-5">
        {visible.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
}
