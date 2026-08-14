"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { formatPrice, type LocalizedProduct } from "@/lib/catalog";
import type { Locale } from "@/i18n";

export function ProductCard({ product }: { product: LocalizedProduct }) {
  const params = useParams<{ locale: string }>();
  const lang = (params?.locale as Locale) ?? "en";

  return (
    <Link
      href={`/${lang}/shop/${product.handle}`}
      className="group block"
      aria-label={product.title}
    >
      <div className="relative aspect-[5/6] overflow-hidden bg-pearl">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          width={1008}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover img-veil transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-lg leading-tight">{product.title}</h3>
        <span className="text-sm text-muted-foreground">{formatPrice(product.price)}</span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{product.tagline}</p>
    </Link>
  );
}
