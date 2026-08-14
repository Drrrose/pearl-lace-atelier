import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

import { cartCount, useCart } from "@/stores/cartStore";

const nav = [
  { to: "/shop", label: "Shop" },
  { to: "/bridal", label: "Engagement" },
  { to: "/lookbook", label: "Lookbook" },
  { to: "/atelier", label: "Atelier" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const lines = useCart((s) => s.lines);
  const openCart = useCart((s) => s.open);
  const count = cartCount(lines);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <button
          type="button"
          aria-label="Open menu"
          className="flex w-24 items-center text-foreground/70 transition-colors hover:text-foreground md:hidden"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-4 w-4" strokeWidth={1.25} />
        </button>

        <nav className="hidden w-64 items-center gap-8 md:flex">
          {nav.slice(0, 2).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="eyebrow transition-colors hover:text-mocha"
              activeProps={{ className: "eyebrow text-mocha" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/" className="flex flex-col items-center leading-none">
          <span className="font-serif text-xl tracking-[0.22em] text-foreground sm:text-2xl">
            PEARL &amp; LACE
          </span>
          <span className="eyebrow mt-1 text-[0.5rem] tracking-[0.42em]">ATELIER</span>
        </Link>

        <div className="flex w-24 items-center justify-end gap-8 md:w-64">
          <nav className="hidden items-center gap-8 md:flex">
            {nav.slice(2).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="eyebrow transition-colors hover:text-mocha"
                activeProps={{ className: "eyebrow text-mocha" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open bag, ${count} items`}
            className="relative text-foreground/70 transition-colors hover:text-foreground"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.25} />
            {count > 0 && (
              <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 font-sans text-[0.5625rem] text-primary-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-background md:hidden">
          <div className="flex h-16 items-center justify-end px-5">
            <button type="button" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>
          <nav className="flex flex-col gap-8 px-8 pt-12">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
