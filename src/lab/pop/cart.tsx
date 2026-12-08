"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { audio } from "@/lab/audio/manager";
import { flavourById, type FlavourId } from "./content";

// The shop's cart, the way a real soda site has one: a count in the header, a drawer that opens
// when you add something, a free-shipping meter, and a checkout that ends on an honest receipt.
// Nothing is sent anywhere: the brand is made up.

export const FREE_SHIP = 3000; // cents

export interface CartLine {
  key: string;
  name: string;
  /** the six cans in the pack */
  cans: FlavourId[];
  qty: number;
  /** price of one pack, in cents, after any subscription saving */
  each: number;
  /** "Every 4 weeks" for a subscription */
  plan?: string;
}

interface Cart {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (line: Omit<CartLine, "qty">) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<Cart | null>(null);

/** the price of six cans, worked out from the cans themselves */
export const sixPrice = (cans: FlavourId[]) => cans.reduce((a, id) => a + flavourById(id).price, 0);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  const add = useCallback((line: Omit<CartLine, "qty">) => {
    setLines((ls) => {
      const hit = ls.find((l) => l.key === line.key);
      return hit ? ls.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { ...line, qty: 1 }];
    });
    audio.sfx("pop");
    setOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty } : l))));
  }, []);

  const value = useMemo<Cart>(
    () => ({
      lines,
      count: lines.reduce((a, l) => a + l.qty, 0),
      subtotal: lines.reduce((a, l) => a + l.qty * l.each, 0),
      open,
      setOpen,
      add,
      setQty,
      clear: () => setLines([]),
    }),
    [lines, open, add, setQty]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** null outside the shop (the how-it's-made page has no cart) */
export const useCart = () => useContext(CartContext);
