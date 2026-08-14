import { createFileRoute, Link } from "@tanstack/react-router";

import atelierHands from "@/assets/engagement-craft.jpg";
import craft from "@/assets/engagement-mirror.jpg";
import bridalDetail from "@/assets/engagement-shabka-tray.jpg";

export const Route = createFileRoute("/atelier")({
  head: () => ({
    meta: [
      { title: "The Engagement Atelier — Pearl & Lace Atelier" },
      {
        name: "description",
        content:
          "Inside our engagement atelier: freshwater pearls set on gold filigree, custom mirror plate calligraphy, ostrich feather arrangement & bespoke Shabka trays.",
      },
      { property: "og:title", content: "The Engagement Atelier — Pearl & Lace Atelier" },
      {
        property: "og:description",
        content:
          "Inside our bespoke engagement atelier of pearl hand mirrors, Shabka trays and feather fans.",
      },
    ],
  }),
  component: AtelierPage,
});

const steps = [
  {
    n: "I",
    title: "Sourcing",
    body: "Grade-A freshwater pearls are selected for perfection of lustre. Optic mirror plates are hand-beveled, and natural ostrich feathers are hand-sorted for fullness.",
  },
  {
    n: "II",
    title: "Crafting & Beading",
    body: "Every single pearl is set by hand with gold filigree wires. Custom gold calligraphy script is engraved onto mirror plates and sealed with liquid 24k gold leaf.",
  },
  {
    n: "III",
    title: "Personalization",
    body: "Preserved champagne floral wreaths, silk satin ribbon bows, and engraved couple names are assembled into a royal Shabka tray or heirloom mirror.",
  },
];

function AtelierPage() {
  return (
    <div>
      <section className="relative h-[74vh] min-h-[460px] w-full overflow-hidden">
        <img
          src={atelierHands}
          alt="Artisan hand-crafting luxury engagement supplies"
          className="h-full w-full object-cover img-veil"
        />
        <div className="absolute inset-0 bg-mocha/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-pearl">
          <p className="eyebrow text-pearl/90">Bespoke Royal Craftsmanship</p>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[1.04] sm:text-7xl font-serif">
            Slowly, &amp; entirely by hand
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
        <p className="font-serif text-2xl leading-relaxed sm:text-3xl">
          “We craft a small number of engagement heirlooms each month. Every mirror, tray, and
          feather fan is made with the reverence your engagement deserves.”
        </p>
        <p className="eyebrow mt-8">The Master Artisan</p>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-3 md:grid-cols-2">
          <img
            src={craft}
            alt="Royal Pearl & Gold Engagement Mirror"
            loading="lazy"
            className="h-full w-full object-cover img-veil rounded-sm shadow-md"
          />
          <img
            src={bridalDetail}
            alt="Bespoke Shabka Pearl Engagement Tray"
            loading="lazy"
            className="h-full w-full object-cover img-veil rounded-sm shadow-md"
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
        <p className="eyebrow">Engagement Commissions</p>
        <h2 className="mx-auto mt-5 max-w-2xl px-6 text-4xl leading-tight sm:text-5xl">
          Have your engagement tray custom created
        </h2>
        <p className="mx-auto mt-6 max-w-md px-6 text-sm leading-relaxed text-muted-foreground">
          Custom gold calligraphy script, personalized couple names, customized flower colors, and
          bespoke mirror tray sizes.
        </p>
        <Link
          to="/shop"
          className="mt-10 inline-block bg-primary px-10 py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-primary-foreground transition-opacity hover:opacity-90 shadow-md"
        >
          Explore engagement collection
        </Link>
      </section>
    </div>
  );
}
