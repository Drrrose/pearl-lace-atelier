import { Link } from "@tanstack/react-router";

import { formatPrice, type Product } from "@/lib/catalog";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/shop/$handle"
      params={{ handle: product.handle }}
      className="group block"
      aria-label={product.title}
    >
      <div className="overflow-hidden bg-pearl">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          width={1008}
          height={1200}
          className="h-full w-full object-cover img-veil transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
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
