import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-pearl">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl tracking-[0.18em]">PEARL &amp; LACE</p>
          <p className="eyebrow mt-1 text-[0.5rem] tracking-[0.42em]">ATELIER</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A small atelier of handcrafted luxury engagement supplies, Shabka trays, beaded flower
            bouquets (بوكيهات الورد), pearl purses, accessories and silk heirlooms. Every piece is
            crafted slowly, by hand, in limited numbers.
          </p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>
              <Link to="/shop" className="transition-colors hover:text-foreground">
                All pieces
              </Link>
            </li>
            <li>
              <Link to="/bridal" className="transition-colors hover:text-foreground">
                Engagement
              </Link>
            </li>
            <li>
              <Link to="/lookbook" className="transition-colors hover:text-foreground">
                Lookbook
              </Link>
            </li>
            <li>
              <Link to="/atelier" className="transition-colors hover:text-foreground">
                The atelier
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Atelier</p>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>Made to order, 3–4 weeks</li>
            <li>Complimentary worldwide delivery</li>
            <li>Private bridal appointments</li>
            <li>studio@pearlandlace.atelier</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1400px] px-5 pb-10 sm:px-8">
        <div className="hairline" />
        <p className="eyebrow mt-6 text-[0.5625rem]">
          © {new Date().getFullYear()} Pearl &amp; Lace Atelier — Handmade in small numbers
        </p>
      </div>
    </footer>
  );
}
