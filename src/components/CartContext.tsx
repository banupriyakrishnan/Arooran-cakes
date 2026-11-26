"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { MENU, type MenuItem } from "@/lib/site";

export type CartLine = { item: MenuItem; qty: number };

type CartCtx = {
  lines: CartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  lastAdded: string | null;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [qty, setQtyMap] = useState<Record<string, number>>({});
  const [isOpen, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const add = useCallback((id: string) => {
    setQtyMap((q) => ({ ...q, [id]: (q[id] ?? 0) + 1 }));
    setLastAdded(id);
    window.setTimeout(() => setLastAdded((cur) => (cur === id ? null : cur)), 1500);
  }, []);

  const setQty = useCallback((id: string, n: number) => {
    setQtyMap((q) => {
      const next = { ...q };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });
  }, []);

  const value = useMemo<CartCtx>(() => {
    const lines = MENU.filter((m) => qty[m.id]).map((item) => ({ item, qty: qty[item.id] }));
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.item.price, 0),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add,
      setQty,
      clear: () => setQtyMap({}),
      lastAdded,
    };
  }, [qty, isOpen, add, setQty, lastAdded]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
