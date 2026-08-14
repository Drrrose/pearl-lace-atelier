import type { Metadata } from "next";
import Link from "next/link";

import { getDictionary, localizedHref, type Locale } from "@/i18n";
import heroRaw from "@/assets/hero-editorial.jpg";
import lookBouquetRaw from "@/assets/beaded-bouquet.jpg";
import lookBagRaw from "@/assets/beaded-bag.jpg";
import lookMirrorRaw from "@/assets/engagement-mirror.jpg";
import lookFanRaw from "@/assets/engagement-fan.jpg";
import lookGeodeRaw from "@/assets/engagement-geode-tray.jpg";
import lookShabkaRaw from "@/assets/engagement-shabka-tray.jpg";

const hero: string = heroRaw.src;
const lookBouquet: string = lookBouquetRaw.src;
const lookBag: string = lookBagRaw.src;
const lookMirror: string = lookMirrorRaw.src;
const lookFan: string = lookFanRaw.src;
const lookGeode: string = lookGeodeRaw.src;
const lookShabka: string = lookShabkaRaw.src;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.lookbook.meta.title,
    description: t.lookbook.meta.description,
    openGraph: { title: t.lookbook.meta.ogTitle, description: t.lookbook.meta.ogDescription },
  };
}

export default async function LookbookPage({ params }: Props) {
  const { locale } = await params;
  const lang = locale as Locale;
  const t = getDictionary(locale);

  return (
    <div className="mx-auto max-w-[1500px] px-3 pt-14 sm:px-6">
      <header className="mx-auto max-w-2xl px-2 text-center">
        <p className="eyebrow">{t.lookbook.header.eyebrow}</p>
        <h1 className="mt-5 text-5xl leading-[1.04] sm:text-7xl font-serif">
          {t.lookbook.header.title}
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          {t.lookbook.header.intro}
        </p>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-12">
        <figure className="md:col-span-7">
          <img
            src={hero}
            alt={t.lookbook.alts.portrait}
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">{t.lookbook.captions.portrait}</figcaption>
        </figure>
        <figure className="md:col-span-5 md:pt-20">
          <img
            src={lookBouquet}
            alt={t.lookbook.alts.bouquet}
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">{t.lookbook.captions.bouquet}</figcaption>
        </figure>

        <figure className="md:col-span-12">
          <img
            src={lookShabka}
            alt={t.lookbook.alts.shabka}
            loading="lazy"
            className="h-[70vh] w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">{t.lookbook.captions.shabka}</figcaption>
        </figure>

        <figure className="md:col-span-4">
          <img
            src={lookBag}
            alt={t.lookbook.alts.bag}
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">{t.lookbook.captions.bag}</figcaption>
        </figure>
        <figure className="md:col-span-4 md:pt-14">
          <img
            src={lookMirror}
            alt={t.lookbook.alts.mirror}
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">{t.lookbook.captions.mirror}</figcaption>
        </figure>
        <figure className="md:col-span-4">
          <img
            src={lookGeode}
            alt={t.lookbook.alts.geode}
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">{t.lookbook.captions.geode}</figcaption>
        </figure>

        <figure className="md:col-span-6">
          <img
            src={lookFan}
            alt={t.lookbook.alts.fan}
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">{t.lookbook.captions.fan}</figcaption>
        </figure>
        <figure className="md:col-span-6 md:pt-24">
          <img
            src={hero}
            alt={t.lookbook.alts.silk}
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">{t.lookbook.captions.silk}</figcaption>
        </figure>
      </div>

      <div className="mt-24 text-center">
        <Link href={localizedHref(lang, "/shop")} className="eyebrow hover:text-foreground">
          {t.lookbook.cta}
        </Link>
      </div>
    </div>
  );
}
