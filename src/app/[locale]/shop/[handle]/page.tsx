import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/site/ProductDetail";
import { getProduct, localizeProduct, products } from "@/lib/catalog";
import { getDictionary, locales, type Locale } from "@/i18n";

type Params = { locale: string; handle: string };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    products.map((product) => ({ locale, handle: product.handle })),
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, handle } = await params;
  const t = getDictionary(locale);
  const product = getProduct(handle);
  if (!product) {
    return { title: t.product.metaUnavailable, robots: { index: false } };
  }
  const p = localizeProduct(product, locale as Locale);
  return {
    title: p.title,
    description: p.tagline,
    openGraph: {
      title: `${p.title} — ${t.meta.defaultTitle.split("—")[1]?.trim() ?? "Pearl & Lace Atelier"}`,
      description: p.tagline,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { locale, handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  return <ProductDetail product={localizeProduct(product, locale as Locale)} />;
}
