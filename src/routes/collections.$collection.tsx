import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { ProductCard } from "@/components/site/ProductCard";
import { collections, productsByCollection, type Collection } from "@/lib/catalog";

export const Route = createFileRoute("/collections/$collection")({
  loader: ({ params }) => {
    const key = params.collection as Collection;
    if (!collections[key]) throw notFound();
    return { key, meta: collections[key], items: productsByCollection(key) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Collection unavailable — Pearl & Lace Atelier" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      meta: [
        { title: `${loaderData.meta.title} — Pearl & Lace Atelier` },
        { name: "description", content: loaderData.meta.description },
        { property: "og:title", content: `${loaderData.meta.title} — Pearl & Lace Atelier` },
        { property: "og:description", content: loaderData.meta.description },
      ],
    };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { meta, items } = Route.useLoaderData();

  return (
    <div>
      <section className="relative h-[62vh] min-h-[420px] w-full overflow-hidden">
        <img
          src={meta.image}
          alt={meta.title}
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/80">{meta.subtitle}</p>
          <h1 className="mt-5 max-w-2xl text-5xl leading-[1.05] sm:text-7xl">{meta.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <p className="mx-auto mt-16 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          {meta.description}
        </p>

        <div className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>

        <div className="mt-24 text-center">
          <Link to="/shop" className="eyebrow hover:text-foreground">
            View every piece
          </Link>
        </div>
      </div>
    </div>
  );
}
