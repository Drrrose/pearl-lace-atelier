import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { SetLocale } from "@/components/site/SetLocale";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CartDrawer } from "@/components/site/CartDrawer";
import { getDictionary, isRtl, locales, type Locale } from "@/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getDictionary(locale);
  return {
    title: { default: t.meta.defaultTitle, template: t.meta.titleTemplate },
    description: t.meta.description,
    authors: [{ name: "Pearl & Lace Atelier" }],
    openGraph: {
      title: t.meta.openGraphTitle,
      description: t.meta.openGraphDescription,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/favicon.ico" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
} & Props) {
  const { locale } = await params;
  const lang = (locales.includes(locale as Locale) ? locale : "en") as Locale;

  return (
    <>
      <SetLocale locale={lang} rtl={isRtl(lang)} />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer locale={lang} />
        <CartDrawer />
      </div>
    </>
  );
}
