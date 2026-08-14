"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { getDictionary, localizedHref, type Locale } from "@/i18n";

export default function NotFound() {
  const params = useParams<{ locale: string }>();
  const lang = (params?.locale as Locale) ?? "en";
  const t = getDictionary(lang);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t.notFound.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.notFound.body}</p>
        <div className="mt-6">
          <Link
            href={localizedHref(lang, "/")}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.notFound.goHome}
          </Link>
        </div>
      </div>
    </div>
  );
}
