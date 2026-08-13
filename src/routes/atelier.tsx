import { createFileRoute, Link } from "@tanstack/react-router";

import atelierHands from "@/assets/atelier-hands.jpg";
import craft from "@/assets/craft-pearls.jpg";
import bridalDetail from "@/assets/category-bridal.jpg";

export const Route = createFileRoute("/atelier")({
  head: () => ({
    meta: [
      { title: "The Atelier — Pearl & Lace Atelier" },
      {
        name: "description",
        content:
          "Inside a small handmade atelier: pearls threaded on silk, tulle cut by hand, lace set stitch by stitch, in limited numbers.",
      },
      { property: "og:title", content: "The Atelier — Pearl & Lace Atelier" },
      {
        property: "og:description",
        content: "Inside a small handmade atelier of beadwork, bridal and silk.",
      },
    ],
  }),
  component: AtelierPage,
});

const steps = [
  {
    n: "I",
    title: "Sourcing",
    body: "Freshwater pearls are chosen by lustre, not by size. Silk arrives undyed; tulle comes from a single French mill.",
  },
  {
    n: "II",
    title: "Beading",
    body: "Every bead is set on silk thread by hand. A cathedral veil takes upwards of forty hours across several days.",
  },
  {
    n: "III",
    title: "Finishing",
    body: "Edges are turned by hand, seams pressed cold, and each piece rests a day before it is wrapped in tissue and silk.",
  },
];

function AtelierPage() {
  return (
    <div>
      <section className="relative h-[74vh] min-h-[460px] w-full overflow-hidden">
        <img
          src={atelierHands}
          alt="Artisan hand-beading ivory tulle"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/80">Since the first veil</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.04] sm:text-7xl">
            Slowly, and entirely by hand
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <p className="font-serif text-2xl leading-relaxed sm:text-3xl">
          “We make a small number of things, and we make them properly. Nothing leaves the atelier
          that we would not keep ourselves.”
        </p>
        <p className="eyebrow mt-8">The founder</p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-3 md:grid-cols-2">
          <img
            src={craft}
            alt="Pearls threaded on silk"
            loading="lazy"
            className="h-full w-full object-cover img-veil"
          />
          <img
            src={bridalDetail}
            alt="Embroidered veil detail"
            loading="lazy"
            className="h-full w-full object-cover img-veil"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8">
        <div className="grid gap-14 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n}>
              <p className="font-serif text-4xl text-rose">{step.n}</p>
              <h2 className="mt-4 text-2xl">{step.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-pearl py-24 text-center">
        <p className="eyebrow">Commissions</p>
        <h2 className="mx-auto mt-5 max-w-2xl px-6 text-4xl leading-tight sm:text-5xl">
          Have something made for you
        </h2>
        <p className="mx-auto mt-6 max-w-md px-6 text-sm leading-relaxed text-muted-foreground">
          Bespoke veils, heirloom re-beading and made-to-measure silk. Written enquiries welcome.
        </p>
        <Link
          to="/shop"
          className="mt-10 inline-block bg-primary px-10 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-primary-foreground transition-opacity hover:opacity-90"
        >
          Explore the collection
        </Link>
      </section>
    </div>
  );
}
