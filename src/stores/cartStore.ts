import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartLine = {
  handle: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  remove: (handle: string) => void;
  setQuantity: (handle: string, quantity: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      add: (line, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.handle === line.handle);
          return {
            isOpen: true,
            lines: existing
              ? state.lines.map((l) =>
                  l.handle === line.handle ? { ...l, quantity: l.quantity + quantity } : l,
                )
              : [...state.lines, { ...line, quantity }],
          };
        }),
      remove: (handle) =>
        set((state) => ({ lines: state.lines.filter((l) => l.handle !== handle) })),
      setQuantity: (handle, quantity) =>
        set((state) => ({
          lines:
            quantity <= 0
              ? state.lines.filter((l) => l.handle !== handle)
              : state.lines.map((l) => (l.handle === handle ? { ...l, quantity } : l)),
        })),
      clear: () => set({ lines: [] }),
    }),
    { name: "pearl-lace-cart", partialize: (state) => ({ lines: state.lines }) },
  ),
);

export function cartCount(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

export function cartTotal(lines: CartLine[]) {
  return lines.reduce((sum, l) => sum + l.quantity * l.price, 0);
}
