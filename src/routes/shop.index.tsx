import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/site/ProductCard";
import { collections, products } from "@/lib/catalog";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "Shop All — Pearl & Lace Atelier" },
      {
        name: "description",
        content:
          "Hand-beaded accessories, bridal veils and combs, and silk lingerie — made slowly in our atelier in limited numbers.",
      },
      { property: "og:title", content: "Shop All — Pearl & Lace Atelier" },
      {
        property: "og:description",
        content: "Hand-beaded accessories, bridal heirlooms and silk lingerie, made to order.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8">
      <div className="rise-in max-w-2xl">
        <p className="eyebrow">The collection</p>
        <h1 className="mt-5 text-4xl leading-[1.1] sm:text-6xl">Every piece, made by hand</h1>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Beads threaded on silk, tulle cut by hand, lace set without a single machine stitch.
          Pieces are made to order in small numbers so nothing is ever hurried.
        </p>
      </div>

      <div className="mt-14 grid gap-3 md:grid-cols-3">
        {(Object.keys(collections) as Array<keyof typeof collections>).map((key) => (
          <Link
            key={key}
            to="/collections/$collection"
            params={{ collection: key }}
            className="group relative overflow-hidden"
          >
            <img
              src={collections[key].image}
              alt={collections[key].title}
              loading="lazy"
              className="h-64 w-full object-cover img-veil transition-transform duration-[1400ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-mocha/20" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-pearl">
              <p className="font-serif text-2xl">{collections[key].title}</p>
              <p className="mt-1 text-xs tracking-[0.18em] uppercase opacity-80">
                {collections[key].subtitle}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="hairline mt-20" />

      <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.handle} product={product} />
        ))}
      </div>
    </div>
  );
}
