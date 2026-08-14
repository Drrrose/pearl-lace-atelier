import type { Metadata } from "next";
import Link from "next/link";

import { getDictionary, localizedHref, type Locale } from "@/i18n";
import atelierHandsRaw from "@/assets/engagement-craft.jpg";
import craftRaw from "@/assets/engagement-mirror.jpg";
import bridalDetailRaw from "@/assets/engagement-shabka-tray.jpg";

const atelierHands: string = atelierHandsRaw.src;
const craft: string = craftRaw.src;
const bridalDetail: string = bridalDetailRaw.src;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: t.atelier.meta.title,
    description: t.atelier.meta.description,
    openGraph: { title: t.atelier.meta.ogTitle, description: t.atelier.meta.ogDescription },
  };
}

export default async function AtelierPage({ params }: Props) {
  const { locale } = await params;
  const lang = locale as Locale;
  const t = getDictionary(locale);

  return (
    <div>
      <section className="relative h-[74vh] min-h-[460px] w-full overflow-hidden">
        <img
          src={atelierHands}
          alt={t.atelier.hero.alt}
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/90">{t.atelier.hero.eyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.04] sm:text-7xl font-serif">
            {t.atelier.hero.title}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <p className="font-serif text-2xl leading-relaxed sm:text-3xl">{t.atelier.quote}</p>
        <p className="eyebrow mt-8">{t.atelier.master}</p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-3 md:grid-cols-2">
          <img
            src={craft}
            alt={t.atelier.imgAlt1}
            loading="lazy"
            className="h-full w-full object-cover img-veil rounded-sm shadow-md"
          />
          <img
            src={bridalDetail}
            alt={t.atelier.imgAlt2}
            loading="lazy"
            className="h-full w-full object-cover img-veil rounded-sm shadow-md"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8">
        <div className="grid gap-14 md:grid-cols-3">
          {t.atelier.steps.map((step) => (
            <div key={step.n}>
              <p className="font-serif text-4xl text-rose">{step.n}</p>
              <h2 className="mt-4 text-2xl">{step.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-pearl py-24 text-center">
        <p className="eyebrow">{t.atelier.commissions.eyebrow}</p>
        <h2 className="mx-auto mt-5 max-w-2xl px-6 text-4xl leading-tight sm:text-5xl">
          {t.atelier.commissions.title}
        </h2>
        <p className="mx-auto mt-6 max-w-md px-6 text-sm leading-relaxed text-muted-foreground">
          {t.atelier.commissions.body}
        </p>
        <Link
          href={localizedHref(lang, "/shop")}
          className="mt-10 inline-block bg-primary px-10 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-primary-foreground transition-opacity hover:opacity-90 shadow-md"
        >
          {t.atelier.commissions.cta}
        </Link>
      </section>
    </div>
  );
}
