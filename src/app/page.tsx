import Link from "next/link";

import { ProductCard } from "@/components/site/ProductCard";
import { collections, productsByCollection } from "@/lib/catalog";
import heroRaw from "@/assets/hero-editorial.jpg";
import craftRaw from "@/assets/engagement-craft.jpg";
import atelierHandsRaw from "@/assets/engagement-craft.jpg";
import campaignRaw from "@/assets/engagement-shabka-tray.jpg";
import lookBouquetRaw from "@/assets/beaded-bouquet.jpg";
import lookBagRaw from "@/assets/beaded-bag.jpg";
import lookMirrorRaw from "@/assets/engagement-mirror.jpg";
import lookFanRaw from "@/assets/engagement-fan.jpg";

const hero: string = heroRaw.src;
const craft: string = craftRaw.src;
const atelierHands: string = atelierHandsRaw.src;
const campaign: string = campaignRaw.src;
const lookBouquet: string = lookBouquetRaw.src;
const lookBag: string = lookBagRaw.src;
const lookMirror: string = lookMirrorRaw.src;
const lookFan: string = lookFanRaw.src;

export default function HomePage() {
  const featured = [
    ...productsByCollection("engagement").slice(0, 2),
    ...productsByCollection("bouquets").slice(0, 1),
    ...productsByCollection("bags").slice(0, 1),
    ...productsByCollection("accessories").slice(0, 1),
    ...productsByCollection("lingerie").slice(0, 1),
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[92vh] min-h-[560px] w-full overflow-hidden">
        <img
          src={hero}
          alt="Luxury handcrafted beadwork, engagement heirlooms, and silk accessories"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-mocha/30 via-mocha/15 to-mocha/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-20 text-center text-pearl">
          <p className="eyebrow rise-in text-pearl/90">Bespoke Handcrafted Luxury</p>
          <h1 className="rise-in mt-6 max-w-4xl text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">
            Beadwork, Engagement &amp; Silk
          </h1>
          <p className="rise-in mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-pearl/90 font-serif italic">
            Hand-beaded pearl Shabka trays, everlasting crystal flower bouquets (بوكيهات الورد),
            couture pearl handbags &amp; luxury silk heirlooms.
          </p>
          <div className="rise-in mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="bg-pearl px-9 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-mocha transition-opacity hover:opacity-90 shadow-lg"
            >
              Shop all collections
            </Link>
            <Link
              href="/bridal"
              className="border border-pearl/80 bg-mocha/30 backdrop-blur-sm px-9 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-pearl transition-colors hover:bg-pearl hover:text-mocha"
            >
              Engagement &amp; Trays
            </Link>
          </div>
        </div>
      </section>

      {/* Category portals grid */}
      <section className="mx-auto max-w-[1500px] px-3 pt-6 sm:px-6 sm:pt-8">
        <div className="text-center mb-8">
          <p className="eyebrow">Curated Collections</p>
          <h2 className="mt-2 text-3xl font-serif text-foreground">
            Explore The Atelier Categories
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(collections) as Array<keyof typeof collections>).map((key) => (
            <Link
              key={key}
              href={`/collections/${key}`}
              className="group relative block overflow-hidden rounded-sm"
            >
              <img
                src={collections[key].image}
                alt={collections[key].title}
                loading="lazy"
                className="h-[55vh] min-h-[380px] w-full object-cover img-veil transition-transform duration-[1600ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mocha/70 via-mocha/20 to-transparent transition-colors group-hover:bg-mocha/40" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-pearl">
                <p className="eyebrow text-pearl/80">{collections[key].subtitle}</p>
                <p className="mt-3 font-serif text-2xl sm:text-3xl leading-tight">
                  {collections[key].title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* The Atelier Craft section (Preserved & Enhanced) */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-28 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <img
          src={craft}
          alt="Artisan hand-beading luxury engagement mirror with freshwater pearls and 24k gold leaf"
          loading="lazy"
          className="w-full object-cover img-veil rounded-sm shadow-xl"
        />
        <div>
          <p className="eyebrow">The Atelier Craft</p>
          <h2 className="mt-6 text-4xl leading-[1.1] sm:text-5xl">
            Forty hours of beading, one heirloom piece
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Nothing here is embroidered by machine or fixed with glue. Pearls are chosen by lustre,
            strung on silk and set one at a time — whether on a bespoke engagement Shabka tray, a
            hand-beaded floral bouquet (بوكيه ورد خرز), or a royal pearl clutch. That is the reason
            a finished edge catches light the way it does.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Every creation is crafted slowly in small numbers, made to stay with you long after the
            celebration.
          </p>
          <Link href="/atelier" className="eyebrow mt-8 inline-block hover:text-foreground">
            Inside the atelier →
          </Link>
        </div>
      </section>

      {/* Featured pieces */}
      <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="text-center">
          <p className="eyebrow">Artisanal Masterpieces</p>
          <h2 className="mt-5 text-4xl sm:text-5xl">Newly Finished Pieces</h2>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.handle} product={product} />
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link href="/shop" className="eyebrow hover:text-foreground">
            View all atelier pieces
          </Link>
        </div>
      </section>

      {/* Wide campaign banner */}
      <section className="relative mt-28 h-[80vh] min-h-[480px] w-full overflow-hidden">
        <img
          src={campaign}
          alt="Bespoke luxury engagement Shabka tray"
          loading="lazy"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/90">The Royal Edition, Volume I</p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.06] sm:text-6xl font-serif">
            Made for your special day, and kept for a lifetime
          </h2>
          <Link
            href="/bridal"
            className="mt-10 border border-pearl/80 bg-mocha/40 backdrop-blur-sm px-9 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-pearl transition-colors hover:bg-pearl hover:text-mocha"
          >
            Discover engagement supplies &amp; trays
          </Link>
        </div>
      </section>

      {/* Editorial triptych showcase */}
      <section className="mx-auto max-w-[1500px] px-3 pt-12 sm:px-6">
        <div className="text-center mb-8">
          <p className="eyebrow">Atelier Lookbook</p>
          <h2 className="mt-2 text-3xl font-serif">Luxury Handcrafted Aesthetics</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              src: lookBouquet,
              alt: "Handcrafted Beaded Pearl Floral Bouquet",
              title: "Beaded Flower Bouquet",
            },
            {
              src: lookBag,
              alt: "Aurélia Royal Pearl & Crystal Handbag",
              title: "Pearl Evening Handbag",
            },
            {
              src: lookMirror,
              alt: "Royal Pearl & Gold Engagement Mirror",
              title: "Pearl Engagement Mirror",
            },
            { src: lookFan, alt: "Séraphine Ostrich Feather Fan", title: "Ostrich Feather Fan" },
          ].map((img) => (
            <div key={img.alt} className="relative group overflow-hidden rounded-sm">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-[48vh] min-h-[340px] w-full object-cover img-veil transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mocha/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-pearl font-serif text-lg">{img.title}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/lookbook" className="eyebrow hover:text-foreground">
            See the full atelier lookbook
          </Link>
        </div>
      </section>

      {/* Atelier note */}
      <section className="relative mt-28 h-[64vh] min-h-[400px] w-full overflow-hidden">
        <img
          src={atelierHands}
          alt="Artisan hand-crafting luxury engagement supplies and beadwork"
          loading="lazy"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-pearl/75" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="max-w-2xl font-serif text-2xl leading-relaxed sm:text-4xl">
            “We make a small number of things, and we make them properly. Nothing leaves the atelier
            that we would not keep ourselves.”
          </p>
          <p className="eyebrow mt-8">Pearl &amp; Lace Atelier</p>
        </div>
      </section>
    </div>
  );
}
