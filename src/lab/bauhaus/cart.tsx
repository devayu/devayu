"use client";

import { audio } from "@/lab/audio/manager";
import { createContext, useCallback, useContext, useMemo, useState } from "react";

// The shop's cart, as on any furniture site: a count in the header, a drawer that slides in when
// you add something, a free-delivery meter, and a checkout that ends on an honest note. Nothing is
// sent anywhere: the company is made up.

export const FREE_DELIVERY = 200;
export const DELIVERY = 29;

export interface CartLine {
  key: string;
  name: string;
  /** what was chosen: "chrome · cane · with arms" */
  detail: string;
  qty: number;
  each: number;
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

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  const add = useCallback((line: Omit<CartLine, "qty">) => {
    setLines((ls) => {
      const hit = ls.find((l) => l.key === line.key);
      return hit ? ls.map((l) => (l === hit ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { ...line, qty: 1 }];
    });
    audio.sfx("click");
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
