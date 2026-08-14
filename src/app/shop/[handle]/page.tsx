import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/site/ProductDetail";
import { getProduct, products } from "@/lib/catalog";

type Params = { handle: string };

export function generateStaticParams() {
  return products.map((product) => ({ handle: product.handle }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) {
    return { title: "Piece unavailable", robots: { index: false } };
  }
  return {
    title: product.title,
    description: product.tagline,
    openGraph: { title: `${product.title} — Pearl & Lace Atelier`, description: product.tagline },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  return <ProductDetail product={product} />;
}
