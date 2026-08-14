import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/site/ProductCard";
import { productsByCollection } from "@/lib/catalog";
import campaign from "@/assets/engagement-shabka-tray.jpg";
import look2 from "@/assets/engagement-fan.jpg";
import craft from "@/assets/engagement-craft.jpg";

export const Route = createFileRoute("/bridal")({
  head: () => ({
    meta: [
      { title: "Engagement Supplies & Shabka Trays — Pearl & Lace Atelier" },
      {
        name: "description",
        content:
          "Handmade luxury engagement Shabka trays, pearl-rimmed mirrors, ostrich feather fans, and geode ring dishes, crafted to order in our atelier.",
      },
      {
        property: "og:title",
        content: "Engagement Supplies & Shabka Trays — Pearl & Lace Atelier",
      },
      {
        property: "og:description",
        content:
          "Handmade luxury engagement Shabka trays, pearl mirrors and feather fans, made to order.",
      },
    ],
  }),
  component: EngagementPage,
});

function EngagementPage() {
  const items = productsByCollection("bridal");

  return (
    <div>
      <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden">
        <img
          src={campaign}
          alt="Luxury engagement Shabka tray"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/90">The Engagement Atelier</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.04] sm:text-7xl">
            Bespoke Engagement Supplies &amp; Shabka Trays
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <img
          src={look2}
          alt="Luxury ostrich feather engagement fan with Swarovski butterfly brooch"
          loading="lazy"
          className="w-full object-cover img-veil rounded-sm shadow-xl"
        />
        <div>
          <p className="eyebrow">Crafted for your grand engagement moment</p>
          <h2 className="mt-6 text-4xl leading-[1.1] sm:text-5xl">
            Gold leaf calligraphy, pearl borders &amp; ostrich feathers
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Every engagement Shabka tray and hand mirror begins with hand-curated freshwater pearls,
            preserved botanical wreaths, and custom gold calligraphy engraving. Designed to hold
            your engagement rings and Shabka jewelry in pure royal grandeur.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Custom engagement commissions are crafted with your personalized names, dates, and
            bespoke color palettes—from warm champagne and blush to celestial lapis quartz.
          </p>
        </div>
      </section>

      <section className="bg-pearl py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="text-center">
            <p className="eyebrow">The Engagement Collection</p>
            <h2 className="mt-5 text-4xl sm:text-5xl">Trays, Mirrors &amp; Feather Fans</h2>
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
          alt="Artisan crafting luxury engagement pieces by hand"
          loading="lazy"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <h2 className="max-w-2xl text-4xl leading-tight sm:text-5xl">
            Custom Engagement Commissions
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-pearl/90">
            Personalized gold calligraphy, custom flower colors &amp; bespoke tray designs crafted
            exclusively for your date.
          </p>
          <Link
            to="/atelier"
            className="mt-8 border border-pearl/80 bg-mocha/30 backdrop-blur-sm px-8 py-3 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-pearl transition-colors hover:bg-pearl hover:text-mocha"
          >
            Commission your tray
          </Link>
        </div>
      </section>
    </div>
  );
}
