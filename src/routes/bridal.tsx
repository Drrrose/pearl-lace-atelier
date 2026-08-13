import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/site/ProductCard";
import { productsByCollection } from "@/lib/catalog";
import campaign from "@/assets/campaign-bridal.jpg";
import look2 from "@/assets/look-2.jpg";
import craft from "@/assets/craft-pearls.jpg";

export const Route = createFileRoute("/bridal")({
  head: () => ({
    meta: [
      { title: "Bridal & Wedding — Pearl & Lace Atelier" },
      {
        name: "description",
        content:
          "Hand-beaded veils, pearl combs and silk keepsakes for the wedding day, made to order in our atelier.",
      },
      { property: "og:title", content: "Bridal & Wedding — Pearl & Lace Atelier" },
      {
        property: "og:description",
        content: "Hand-beaded veils, pearl combs and silk keepsakes, made to order.",
      },
    ],
  }),
  component: BridalPage,
});

function BridalPage() {
  const items = productsByCollection("bridal");

  return (
    <div>
      <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
        <img src={campaign} alt="Bridal campaign" className="h-full w-full object-cover img-veil" />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/80">The bridal atelier</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.04] sm:text-7xl">
            Something to keep long after the day
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <img
          src={look2}
          alt="Pearl comb worn in a low chignon"
          loading="lazy"
          className="w-full object-cover img-veil"
        />
        <div>
          <p className="eyebrow">Made for one wearing, kept for a lifetime</p>
          <h2 className="mt-6 text-4xl leading-[1.1] sm:text-5xl">
            Veils cut by hand, pearls set one at a time
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Every bridal piece begins as a length of French tulle or a spool of silk thread. We cut,
            gather and bead entirely by hand — no machine embroidery, no glued stones. It takes
            longer, and it shows in the way the light moves across a finished edge.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Bridal orders are made to your measurements and colour, from ivory through to the softest
            blush.
          </p>
        </div>
      </section>

      <section className="bg-pearl py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="text-center">
            <p className="eyebrow">The bridal edit</p>
            <h2 className="mt-5 text-4xl sm:text-5xl">Veils, combs &amp; keepsakes</h2>
          </div>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <ProductCard key={product.handle} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-[60vh] min-h-[380px] w-full overflow-hidden">
        <img
          src={craft}
          alt="Pearls being threaded by hand"
          loading="lazy"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <h2 className="max-w-2xl text-4xl leading-tight sm:text-5xl">
            Private bridal appointments
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-pearl/80">
            Fittings, colour matching and bespoke commissions, by appointment at the atelier.
          </p>
          <Link
            to="/atelier"
            className="mt-8 border border-pearl/60 px-8 py-3 font-sans text-[0.6875rem] uppercase tracking-[0.28em] transition-colors hover:bg-pearl hover:text-mocha"
          >
            Visit the atelier
          </Link>
        </div>
      </section>
    </div>
  );
}
