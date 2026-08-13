import { createFileRoute, Link } from "@tanstack/react-router";

import hero from "@/assets/hero-editorial.jpg";
import look1 from "@/assets/look-1.jpg";
import look2 from "@/assets/look-2.jpg";
import look3 from "@/assets/look-3.jpg";
import campaign from "@/assets/campaign-bridal.jpg";
import beaded from "@/assets/category-beaded.jpg";
import lingerie from "@/assets/category-lingerie.jpg";
import veil from "@/assets/product-veil.jpg";

export const Route = createFileRoute("/lookbook")({
  head: () => ({
    meta: [
      { title: "Lookbook — Pearl & Lace Atelier" },
      {
        name: "description",
        content:
          "An editorial study in pearl, ivory and blush: hand-beaded accessories, bridal veils and silk lingerie photographed in natural light.",
      },
      { property: "og:title", content: "Lookbook — Pearl & Lace Atelier" },
      {
        property: "og:description",
        content: "An editorial study in pearl, ivory and blush from the Pearl & Lace Atelier.",
      },
    ],
  }),
  component: LookbookPage,
});

function LookbookPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-3 pt-14 sm:px-6">
      <header className="mx-auto max-w-2xl px-2 text-center">
        <p className="eyebrow">Volume I</p>
        <h1 className="mt-5 text-5xl leading-[1.04] sm:text-7xl">Pearl, Ivory, Blush</h1>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Photographed in daylight, unretouched. A record of what leaves the atelier.
        </p>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-3 md:grid-cols-12">
        <figure className="md:col-span-7">
          <img src={hero} alt="Bridal editorial" className="w-full object-cover img-veil" />
          <figcaption className="eyebrow mt-3">01 — The bride, in silk</figcaption>
        </figure>
        <figure className="md:col-span-5 md:pt-20">
          <img src={look2} alt="Pearl comb" loading="lazy" className="w-full object-cover img-veil" />
          <figcaption className="eyebrow mt-3">02 — Perle comb, worn low</figcaption>
        </figure>

        <figure className="md:col-span-12">
          <img
            src={campaign}
            alt="Bridal campaign"
            loading="lazy"
            className="h-[70vh] w-full object-cover img-veil"
          />
          <figcaption className="eyebrow mt-3">03 — Cathedral length, in movement</figcaption>
        </figure>

        <figure className="md:col-span-4">
          <img src={look1} alt="Beaded clutch" loading="lazy" className="w-full object-cover img-veil" />
          <figcaption className="eyebrow mt-3">04 — Lune clutch, held</figcaption>
        </figure>
        <figure className="md:col-span-4 md:pt-14">
          <img src={beaded} alt="Beaded jewellery" loading="lazy" className="w-full object-cover img-veil" />
          <figcaption className="eyebrow mt-3">05 — Beadwork, still life</figcaption>
        </figure>
        <figure className="md:col-span-4">
          <img src={veil} alt="Pearl veil" loading="lazy" className="w-full object-cover img-veil" />
          <figcaption className="eyebrow mt-3">06 — Céleste veil, laid flat</figcaption>
        </figure>

        <figure className="md:col-span-6">
          <img src={look3} alt="Silk lingerie" loading="lazy" className="w-full object-cover img-veil" />
          <figcaption className="eyebrow mt-3">07 — Silk, at rest</figcaption>
        </figure>
        <figure className="md:col-span-6 md:pt-24">
          <img src={lingerie} alt="Lace lingerie" loading="lazy" className="w-full object-cover img-veil" />
          <figcaption className="eyebrow mt-3">08 — Chantilly, close</figcaption>
        </figure>
      </div>

      <div className="mt-24 text-center">
        <Link to="/shop" className="eyebrow hover:text-foreground">
          Shop the collection
        </Link>
      </div>
    </div>
  );
}
