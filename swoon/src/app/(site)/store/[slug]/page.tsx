import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/store/ProductCard";
import { ProductDetail } from "@/components/store/ProductDetail";
import { getProduct, products } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const related = [
    ...products.filter((item) => item.slug !== product.slug && item.tieIn === product.tieIn),
    ...products.filter((item) => item.tieIn !== product.tieIn),
  ].slice(0, 5);

  return (
    <div className="shell">
      <nav aria-label="Breadcrumb" className="pt-6 text-meta">
        <Link href="/store" className="text-secondary hover:text-ink">
          Store
        </Link>
        <span className="text-secondary"> / {product.category}</span>
      </nav>
      <ProductDetail product={product} />
      <section aria-labelledby="more-from-store" className="pt-12 md:pt-16">
        <h2 id="more-from-store" className="mb-4 font-serif text-shelf font-semibold text-ink">
          More from the store
        </h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 2xl:grid-cols-5">
          {related.map((item) => (
            <li key={item.slug}>
              <ProductCard product={item} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
