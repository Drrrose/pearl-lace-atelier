import Link from "next/link";

import { getDictionary, localizedHref, type Locale } from "@/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const lang = locale;
  const t = getDictionary(locale);

  return (
    <footer className="mt-24 border-t border-border/60 bg-pearl">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl tracking-[0.18em]">{t.common.brand}</p>
          <p className="eyebrow mt-1 text-[0.5rem] tracking-[0.42em]">{t.common.brandSub}</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t.common.footer.blurb}
          </p>
        </div>
        <div>
          <p className="eyebrow">{t.common.footer.explore}</p>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link
                href={localizedHref(lang, "/shop")}
                className="transition-colors hover:text-foreground"
              >
                {t.common.footer.allPieces}
              </Link>
            </li>
            <li>
              <Link
                href={localizedHref(lang, "/bridal")}
                className="transition-colors hover:text-foreground"
              >
                {t.common.footer.engagement}
              </Link>
            </li>
            <li>
              <Link
                href={localizedHref(lang, "/lookbook")}
                className="transition-colors hover:text-foreground"
              >
                {t.common.footer.lookbook}
              </Link>
            </li>
            <li>
              <Link
                href={localizedHref(lang, "/atelier")}
                className="transition-colors hover:text-foreground"
              >
                {t.common.footer.atelier}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">{t.common.footer.atelierHeading}</p>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>{t.common.footer.madeToOrder}</li>
            <li>{t.common.footer.delivery}</li>
            <li>{t.common.footer.appointments}</li>
            <li>{t.common.footer.email}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1400px] px-5 pb-10 sm:px-8">
        <div className="hairline" />
        <p className="eyebrow mt-6 text-[0.5625rem]">
          {t.common.footer.copyright(new Date().getFullYear())}
        </p>
      </div>
    </footer>
  );
}
