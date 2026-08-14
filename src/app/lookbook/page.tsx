import type { Metadata } from "next";
import Link from "next/link";

import heroRaw from "@/assets/hero-editorial.jpg";
import lookBouquetRaw from "@/assets/beaded-bouquet.jpg";
import lookBagRaw from "@/assets/beaded-bag.jpg";
import lookMirrorRaw from "@/assets/engagement-mirror.jpg";
import lookFanRaw from "@/assets/engagement-fan.jpg";
import lookGeodeRaw from "@/assets/engagement-geode-tray.jpg";
import lookShabkaRaw from "@/assets/engagement-shabka-tray.jpg";

const hero: string = heroRaw.src;
const lookBouquet: string = lookBouquetRaw.src;
const lookBag: string = lookBagRaw.src;
const lookMirror: string = lookMirrorRaw.src;
const lookFan: string = lookFanRaw.src;
const lookGeode: string = lookGeodeRaw.src;
const lookShabka: string = lookShabkaRaw.src;

export const metadata: Metadata = {
  title: "Atelier Lookbook",
  description:
    "An editorial study in luxury beadwork: hand-beaded pearl bouquets (بوكيهات الورد), pearl handbags, Shabka ring trays, mirrors, and feather fans.",
  openGraph: {
    title: "Atelier Lookbook — Pearl & Lace Atelier",
    description:
      "An editorial study in high-end luxury beadwork, engagement supplies and silk heirlooms.",
  },
};

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-3 pt-14 sm:px-6">
      <header className="mx-auto max-w-2xl px-2 text-center">
        <p className="eyebrow">Atelier Lookbook — Volume I</p>
        <h1 className="mt-5 text-5xl leading-[1.04] sm:text-7xl font-serif">Royal &amp; Bespoke</h1>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          A visual archive of luxury hand-beaded flower bouquets (بوكيهات الورد), pearl handbags,
          Shabka mirror trays, ostrich feather fans, and gold-rimmed mirrors.
        </p>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-12">
        <figure className="md:col-span-7">
          <img
            src={hero}
            alt="Luxury beadwork and silk heirlooms"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">01 — The Atelier Portrait</figcaption>
        </figure>
        <figure className="md:col-span-5 md:pt-20">
          <img
            src={lookBouquet}
            alt="Séraphine Beaded Pearl Floral Bouquet"
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">
            02 — Séraphine Hand-Beaded Pearl Floral Bouquet (بوكيه ورد خرز)
          </figcaption>
        </figure>

        <figure className="md:col-span-12">
          <img
            src={lookShabka}
            alt="Bespoke Shabka Pearl Engagement Tray"
            loading="lazy"
            className="h-[70vh] w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">
            03 — Bespoke Shabka Mirror Presentation Tray
          </figcaption>
        </figure>

        <figure className="md:col-span-4">
          <img
            src={lookBag}
            alt="Aurélia Royal Pearl & Crystal Handbag"
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">04 — Aurélia Royal Pearl Evening Handbag</figcaption>
        </figure>
        <figure className="md:col-span-4 md:pt-14">
          <img
            src={lookMirror}
            alt="Royal Pearl & Gold Engagement Mirror"
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">05 — Royal Pearl &amp; Gold Hand Mirror</figcaption>
        </figure>
        <figure className="md:col-span-4">
          <img
            src={lookGeode}
            alt="Celestial Lapis Quartz Crescent Geode Tray"
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">06 — Lapis Quartz Crescent Geode Tray</figcaption>
        </figure>

        <figure className="md:col-span-6">
          <img
            src={lookFan}
            alt="Séraphine Ostrich Feather Fan"
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">
            07 — Ostrich Feather Fan with Swarovski Butterfly Brooch
          </figcaption>
        </figure>
        <figure className="md:col-span-6 md:pt-24">
          <img
            src={hero}
            alt="Silk and Lace Atelier Detail"
            loading="lazy"
            className="w-full object-cover img-veil rounded-sm shadow-md"
          />
          <figcaption className="eyebrow mt-3">08 — Washed Silk &amp; Chantilly Lace</figcaption>
        </figure>
      </div>

      <div className="mt-24 text-center">
        <Link href="/shop" className="eyebrow hover:text-foreground">
          Shop all atelier collections
        </Link>
      </div>
    </div>
  );
}
