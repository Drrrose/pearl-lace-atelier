import type { Metadata } from "next";
import Link from "next/link";

import { ProductCard } from "@/components/site/ProductCard";
import { localizeProduct, productsByCollection } from "@/lib/catalog";
import { getDictionary, localizedHref, type Locale } from "@/i18n";
import campaignRaw from "@/assets/engagement-shabka-tray.jpg";
import look2Raw from "@/assets/engagement-fan.jpg";
import craftRaw from "@/assets/engagement-craft.jpg";

const campaign: string = campaignRaw.src;
const look2: string = look2Raw.src;
const craft: string = craftRaw.src;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.bridal.meta.title,
    description: t.bridal.meta.description,
    openGraph: { title: t.bridal.meta.ogTitle, description: t.bridal.meta.ogDescription },
  };
}

export default async function EngagementPage({ params }: Props) {
  const { locale } = await params;
  const lang = locale as Locale;
  const t = getDictionary(locale);
  const items = productsByCollection("engagement").map((p) => localizeProduct(p, lang));

  return (
    <div>
      <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
        <img
          src={campaign}
          alt={t.bridal.hero.alt}
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/90">{t.bridal.hero.eyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.04] sm:text-7xl">
            {t.bridal.hero.title}
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <img
          src={look2}
          alt={t.bridal.section.alt}
          loading="lazy"
          className="w-full object-cover img-veil rounded-sm shadow-xl"
        />
        <div>
          <p className="eyebrow">{t.bridal.section.eyebrow}</p>
          <h2 className="mt-6 text-4xl leading-[1.1] sm:text-5xl">{t.bridal.section.title}</h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            {t.bridal.section.body1}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {t.bridal.section.body2}
          </p>
        </div>
      </section>

      <section className="bg-pearl py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="text-center">
            <p className="eyebrow">{t.bridal.collection.eyebrow}</p>
            <h2 className="mt-5 text-4xl sm:text-5xl">{t.bridal.collection.title}</h2>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-[60vh] min-h-[380px] w-full overflow-hidden">
        <img
          src={craft}
          alt={t.bridal.cta.alt}
          loading="lazy"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <h2 className="max-w-2xl text-4xl leading-tight sm:text-5xl">{t.bridal.cta.title}</h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-pearl/90">{t.bridal.cta.body}</p>
          <Link
            href={localizedHref(lang, "/atelier")}
            className="mt-8 border border-pearl/80 bg-mocha/30 backdrop-blur-sm px-8 py-3 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-pearl transition-colors hover:bg-pearl hover:text-mocha"
          >
            {t.bridal.cta.button}
          </Link>
        </div>
      </section>
    </div>
  );
}
