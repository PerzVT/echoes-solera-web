import raw from "./products.json";

export const CATEGORIES = ["Apparel", "Accessories", "Collectibles", "Prints"] as const;
export type Category = (typeof CATEGORIES)[number];

export const SINGLE_EDITION = "One edition";

export interface ProductImage {
  label: string;
  src: string;
}

export interface Product {
  slug: string;
  name: string;
  tieIn: string;
  category: Category;
  priceCents: number;
  variants: string[];
  description: string;
  image: string;
  gallery: ProductImage[];
}

type RawProduct = (typeof raw)[number];

function parseCategory(value: string): Category {
  const match = CATEGORIES.find((category) => category === value);
  if (!match) throw new Error(`Unexpected product category: ${value}`);
  return match;
}

function parseProduct(entry: RawProduct): Product {
  return {
    slug: entry.slug,
    name: entry.name,
    tieIn: entry.tieIn,
    category: parseCategory(entry.category),
    priceCents: entry.priceCents,
    variants: entry.variants,
    description: entry.description,
    image: entry.image,
    gallery: entry.gallery,
  };
}

export const products: Product[] = raw.map(parseProduct);

const bySlug = new Map(products.map((product) => [product.slug, product]));

export function getProduct(slug: string): Product | undefined {
  return bySlug.get(slug);
}


// Most sources are 3:2 and shown cropped to a square, so the browser needs an image
// about 1.5 times the box width to stay sharp. Square sources only cost a little more.
export const PRODUCT_CARD_SIZES = "(min-width: 1536px) 540px, (min-width: 1024px) 38vw, (min-width: 768px) 50vw, 75vw";
export const PRODUCT_HERO_SIZES = "(min-width: 1024px) 960px, 150vw";
