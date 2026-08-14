import type { Metadata } from "next";
import Link from "next/link";

import { ProductCard } from "@/components/site/ProductCard";
import { collections, localizeCollections, localizeProduct, products } from "@/lib/catalog";
import { getDictionary, localizedHref, type Locale } from "@/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.shop.meta.title,
    description: t.shop.meta.description,
    openGraph: { title: t.shop.meta.ogTitle, description: t.shop.meta.ogDescription },
  };
}

export default async function ShopPage({ params }: Props) {
  const { locale } = await params;
  const lang = locale as Locale;
  const t = getDictionary(locale);
  const col = localizeCollections(collections, lang);
  const items = products.map((p) => localizeProduct(p, lang));

  return (
    <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8">
      <div className="rise-in max-w-2xl">
        <p className="eyebrow">{t.shop.eyebrow}</p>
        <h1 className="mt-5 text-4xl leading-[1.1] sm:text-6xl">{t.shop.title}</h1>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{t.shop.intro}</p>
      </div>

      <div className="mt-14 grid gap-3 md:grid-cols-3">
        {(Object.keys(col) as Array<keyof typeof col>).map((key) => (
          <Link
            key={key}
            href={localizedHref(lang, `/collections/${key}`)}
            className="group relative overflow-hidden"
          >
            <img
              src={col[key].image}
              alt={col[key].title}
              loading="lazy"
              className="h-64 w-full object-cover img-veil transition-transform duration-[1400ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-mocha/20" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-pearl">
              <p className="font-serif text-2xl">{col[key].title}</p>
              <p className="mt-1 text-xs tracking-[0.18em] uppercase opacity-80">
                {col[key].subtitle}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="hairline mt-20" />

      <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <ProductCard key={product.handle} product={product} />
        ))}
      </div>
    </div>
  );
}
