import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/site/ProductCard";
import {
  collections,
  localizeCollection,
  localizeProduct,
  productsByCollection,
  type Collection,
} from "@/lib/catalog";
import { getDictionary, localizedHref, locales, type Locale } from "@/i18n";

export const dynamicParams = false;

type Params = { locale: string; collection: string };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.keys(collections).map((collection) => ({ locale, collection })),
  );
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, collection } = await params;
  const t = getDictionary(locale);
  const meta = collections[collection as Collection];
  if (!meta) {
    return { title: t.collection.metaUnavailable, robots: { index: false } };
  }
  const m = localizeCollection(meta, locale as Locale);
  return {
    title: m.title,
    description: m.description,
    openGraph: {
      title: `${m.title} — ${t.meta.defaultTitle.split("—")[1]?.trim() ?? "Pearl & Lace Atelier"}`,
      description: m.description,
    },
  };
}

export default async function CollectionPage({ params }: { params: Promise<Params> }) {
  const { locale, collection } = await params;
  const lang = locale as Locale;
  const t = getDictionary(locale);
  const key = collection as Collection;
  const meta = collections[key];
  if (!meta) notFound();
  const m = localizeCollection(meta, lang);
  const items = productsByCollection(key).map((p) => localizeProduct(p, lang));

  return (
    <div>
      <section className="relative h-[62vh] min-h-[420px] w-full overflow-hidden">
        <img src={m.image} alt={m.title} className="h-full w-full object-cover img-veil" />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/80">{m.subtitle}</p>
          <h1 className="mt-5 max-w-2xl text-5xl leading-[1.05] sm:text-7xl">{m.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <p className="mx-auto mt-16 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          {m.description}
        </p>

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>

        <div className="mt-24 text-center">
          <Link href={localizedHref(lang, "/shop")} className="eyebrow hover:text-foreground">
            {t.collection.viewEveryPiece}
          </Link>
        </div>
      </div>
    </div>
  );
}
