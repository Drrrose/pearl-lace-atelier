"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect } from "react";

import { getDictionary, localizedHref, type Locale } from "@/i18n";
import { reportLovableError } from "@/lib/lovable-error-reporting";

export default function ErrorComponent({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ locale: string }>();
  const lang = (params?.locale as Locale) ?? "en";
  const t = getDictionary(lang);

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "nextjs_error_boundary" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{t.error.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.error.body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.error.tryAgain}
          </button>
          <Link
            href={localizedHref(lang, "/")}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t.error.goHome}
          </Link>
        </div>
      </div>
    </div>
  );
}
