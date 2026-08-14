"use client";

import { X, Minus, Plus } from "lucide-react";

import { formatPrice } from "@/lib/catalog";
import { cartTotal, useCart } from "@/stores/cartStore";

export function CartDrawer() {
  const { lines, isOpen, close, setQuantity, remove } = useCart();
  const total = cartTotal(lines);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close bag"
        onClick={close}
        className="absolute inset-0 bg-mocha/25 backdrop-blur-[2px]"
      />
      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-border bg-pearl">
        <div className="flex items-center justify-between border-b border-border/60 px-6 py-5">
          <p className="eyebrow">Your bag</p>
          <button type="button" onClick={close} aria-label="Close bag">
            <X className="h-4 w-4" strokeWidth={1.25} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-serif text-2xl">Your bag is empty</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Pieces you save will be gathered here.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <ul className="space-y-6">
              {lines.map((line) => (
                <li key={line.handle} className="flex gap-4">
                  <img
                    src={line.image}
                    alt={line.title}
                    loading="lazy"
                    className="h-28 w-20 object-cover img-veil"
                  />
                  <div className="flex-1">
                    <p className="font-serif text-lg leading-tight">{line.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{formatPrice(line.price)}</p>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex items-center gap-3 border border-border px-2 py-1">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => setQuantity(line.handle, line.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.25} />
                        </button>
                        <span className="w-4 text-center text-sm">{line.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => setQuantity(line.handle, line.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.25} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(line.handle)}
                        className="eyebrow text-[0.5625rem] hover:text-foreground"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-border/60 px-6 py-6">
          <div className="flex items-baseline justify-between">
            <span className="eyebrow">Subtotal</span>
            <span className="font-serif text-2xl">{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Complimentary worldwide delivery. Made-to-order pieces ship in 3–4 weeks.
          </p>
          <button
            type="button"
            disabled={lines.length === 0}
            className="mt-5 w-full bg-primary py-4 font-sans text-[0.6875rem] uppercase tracking-[0.28em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            Proceed to checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
