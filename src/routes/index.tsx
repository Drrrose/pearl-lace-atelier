import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/site/ProductCard";
import { collections, products } from "@/lib/catalog";
import hero from "@/assets/hero-editorial.jpg";
import craft from "@/assets/craft-pearls.jpg";
import atelierHands from "@/assets/atelier-hands.jpg";
import campaign from "@/assets/campaign-bridal.jpg";
import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const featured = products.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[92vh] min-h-[560px] w-full overflow-hidden">
        <img
          src={hero}
          alt="Bride in ivory silk wearing a hand-beaded pearl veil"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mocha/20 via-mocha/10 to-mocha/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-20 text-center text-pearl">
          <p className="eyebrow rise-in text-pearl/80">Handmade in limited numbers</p>
          <h1 className="rise-in mt-6 max-w-4xl text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">
            Beadwork, bridal &amp; silk
          </h1>
          <p className="rise-in mt-6 max-w-md text-sm leading-relaxed text-pearl/85">
            Pearls threaded on silk, tulle cut by hand, lace set stitch by stitch.
          </p>
          <div className="rise-in mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/shop"
              className="bg-pearl px-9 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-mocha transition-opacity hover:opacity-90"
            >
              Shop the collection
            </Link>
            <Link
              to="/bridal"
              className="border border-pearl/60 px-9 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] transition-colors hover:bg-pearl hover:text-mocha"
            >
              Bridal
            </Link>
          </div>
        </div>
      </section>

      {/* Category portals */}
      <section className="mx-auto max-w-[1500px] px-3 pt-3 sm:px-6 sm:pt-6">
        <div className="grid gap-3 md:grid-cols-3">
          {(Object.keys(collections) as Array<keyof typeof collections>).map((key) => (
            <Link
              key={key}
              to="/collections/$collection"
              params={{ collection: key }}
              className="group relative block overflow-hidden"
            >
              <img
                src={collections[key].image}
                alt={collections[key].title}
                loading="lazy"
                className="h-[64vh] min-h-[420px] w-full object-cover img-veil transition-transform duration-[1600ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-mocha/15 transition-colors group-hover:bg-mocha/25" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-pearl">
                <p className="eyebrow text-pearl/80">{collections[key].subtitle}</p>
                <p className="mt-3 font-serif text-3xl leading-tight">{collections[key].title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Craft split */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-28 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <img
          src={craft}
          alt="Pearls threaded onto silk thread"
          loading="lazy"
          className="w-full object-cover img-veil"
        />
        <div>
          <p className="eyebrow">The hand behind it</p>
          <h2 className="mt-6 text-4xl leading-[1.1] sm:text-5xl">
            Forty hours of beading, one veil
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Nothing here is embroidered by machine or fixed with glue. Pearls are chosen by lustre,
            strung on silk and set one at a time — the reason a finished edge catches light the way it
            does.
          </p>
          <Link to="/atelier" className="eyebrow mt-8 inline-block hover:text-foreground">
            Inside the atelier →
          </Link>
        </div>
      </section>

      {/* Featured pieces */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="text-center">
          <p className="eyebrow">Newly finished</p>
          <h2 className="mt-5 text-4xl sm:text-5xl">Pieces leaving the atelier</h2>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/shop" className="eyebrow hover:text-foreground">
            View all pieces
          </Link>
        </div>
      </section>

      {/* Wide campaign */}
      <section className="relative mt-28 h-[80vh] min-h-[480px] w-full overflow-hidden">
        <img
          src={campaign}
          alt="Bridal campaign in ivory and blush"
          loading="lazy"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/80">Bridal, Volume I</p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.06] sm:text-6xl">
            For the day, and every year after
          </h2>
          <Link
            to="/bridal"
            className="mt-10 border border-pearl/60 px-9 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] transition-colors hover:bg-pearl hover:text-mocha"
          >
            Discover bridal
          </Link>
        </div>
      </section>

      {/* Editorial triptych */}
      <section className="mx-auto max-w-[1500px] px-3 pt-3 sm:px-6 sm:pt-6">
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { src: look1, alt: "Beaded clutch held by a bride" },
            { src: look2, alt: "Pearl comb in a low chignon" },
            { src: look3, alt: "Blush silk lingerie on an antique chair" },
          ].map((img, i) => (
            <img
              key={img.alt}
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={`w-full object-cover img-veil ${i === 1 ? "md:mt-16" : ""}`}
            />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/lookbook" className="eyebrow hover:text-foreground">
            See the full lookbook
          </Link>
        </div>
      </section>

      {/* Atelier note */}
      <section className="relative mt-28 h-[64vh] min-h-[400px] w-full overflow-hidden">
        <img
          src={atelierHands}
          alt="Artisan hand-sewing pearls onto ivory tulle"
          loading="lazy"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-pearl/70" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="max-w-2xl font-serif text-2xl leading-relaxed sm:text-4xl">
            “We make a small number of things, and we make them properly.”
          </p>
          <p className="eyebrow mt-8">Pearl &amp; Lace Atelier</p>
        </div>
      </section>
    </div>
  );
}
