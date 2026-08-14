import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";

import { ProductCard } from "@/components/site/ProductCard";
import { formatPrice, getProduct, products } from "@/lib/catalog";
import { useCart } from "@/stores/cartStore";

export const Route = createFileRoute("/shop/$handle")({
  loader: ({ params }) => {
    const product = getProduct(params.handle);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Piece unavailable — Pearl & Lace Atelier" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { product } = loaderData;
    return {
      meta: [
        { title: `${product.title} — Pearl & Lace Atelier` },
        { name: "description", content: product.tagline },
        { property: "og:title", content: `${product.title} — Pearl & Lace Atelier` },
        { property: "og:description", content: product.tagline },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const add = useCart((s) => s.add);
  const [active, setActive] = useState(0);

  const related = products.filter((p) => p.handle !== product.handle).slice(0, 3);

  return (
    <div>
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pt-10 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="rise-in">
          <img
            src={product.gallery[active]}
            alt={product.title}
            width={1008}
            height={1200}
            className="w-full object-cover img-veil"
          />
          {product.gallery.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`View image ${i + 1}`}
                  className={`h-24 w-20 overflow-hidden border transition-colors ${
                    active === i ? "border-rose" : "border-transparent"
                  }`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover img-veil"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-10">
          <Link to="/shop" className="eyebrow hover:text-foreground">
            ← All pieces
          </Link>
          <h1 className="mt-6 text-4xl leading-[1.1] sm:text-5xl">{product.title}</h1>
          <p className="mt-3 text-sm italic text-muted-foreground">{product.tagline}</p>
          <p className="mt-6 font-serif text-2xl">{formatPrice(product.price)}</p>

          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <button
            type="button"
            onClick={() =>
              add({
                handle: product.handle,
                title: product.title,
                price: product.price,
                image: product.image,
              })
            }
            className="mt-10 w-full bg-primary py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            Add to bag
          </button>

          <div className="hairline mt-12" />

          <div className="mt-8 space-y-8">
            <div>
              <p className="eyebrow">Details</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Materials</p>
              <p className="mt-4 text-sm text-muted-foreground">{product.materials}</p>
            </div>
            <div>
              <p className="eyebrow">From the atelier</p>
              <p className="mt-4 font-serif text-xl leading-snug">{product.atelierNote}</p>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto mt-28 max-w-[1400px] px-5 sm:px-8">
        <p className="eyebrow">You may also love</p>
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-3">
          {related.map((p) => (
            <ProductCard key={p.handle} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
