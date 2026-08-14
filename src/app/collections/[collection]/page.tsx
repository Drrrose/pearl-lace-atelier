import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/site/ProductCard";
import { collections, productsByCollection, type Collection } from "@/lib/catalog";

export const dynamicParams = false;

type Params = { collection: string };

export function generateStaticParams() {
  return Object.keys(collections).map((collection) => ({ collection }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { collection } = await params;
  const meta = collections[collection as Collection];
  if (!meta) {
    return { title: "Collection unavailable", robots: { index: false } };
  }
  return {
    title: meta.title,
    description: meta.description,
    openGraph: { title: `${meta.title} — Pearl & Lace Atelier`, description: meta.description },
  };
}

export default async function CollectionPage({ params }: { params: Promise<Params> }) {
  const { collection } = await params;
  const key = collection as Collection;
  const meta = collections[key];
  if (!meta) notFound();
  const items = productsByCollection(key);

  return (
    <div>
      <section className="relative h-[62vh] min-h-[420px] w-full overflow-hidden">
        <img src={meta.image} alt={meta.title} className="h-full w-full object-cover img-veil" />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/80">{meta.subtitle}</p>
          <h1 className="mt-5 max-w-2xl text-5xl leading-[1.05] sm:text-7xl">{meta.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <p className="mx-auto mt-16 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          {meta.description}
        </p>

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>

        <div className="mt-24 text-center">
          <Link href="/shop" className="eyebrow hover:text-foreground">
            View every piece
          </Link>
        </div>
      </div>
    </div>
  );
}
