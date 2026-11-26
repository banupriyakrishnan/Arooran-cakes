"use client";

import Image from "next/image";
import { useEffect } from "react";
import { formatINR } from "@/lib/site";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const { lines, total, isOpen, close, setQty } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div onClick={close} className={`absolute inset-0 bg-cocoa-900/40 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`} />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-cream-50 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-cream-200 px-5 py-4">
          <h2 className="font-display text-xl font-semibold text-cocoa-900">Your cart</h2>
          <button onClick={close} className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream-200" aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="mt-16 text-center text-cocoa-500">
              <p className="text-4xl" aria-hidden>
                🧁
              </p>
              <p className="mt-3">Your cart is empty.</p>
              <a href="#menu" onClick={close} className="mt-4 inline-block font-semibold text-berry-600 underline">
                Browse the menu
              </a>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map(({ item, qty }) => (
                <li key={item.id} className="flex gap-3">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-cream-200">
                    <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-cocoa-900">{item.name}</p>
                    <p className="text-xs text-cocoa-500">
                      {formatINR(item.price)} {item.unit}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => setQty(item.id, qty - 1)} className="h-7 w-7 rounded-full border border-cream-200 hover:bg-cream-100" aria-label={`Decrease ${item.name}`}>
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">{qty}</span>
                      <button onClick={() => setQty(item.id, qty + 1)} className="h-7 w-7 rounded-full border border-cream-200 hover:bg-cream-100" aria-label={`Increase ${item.name}`}>
                        +
                      </button>
                    </div>
                  </div>
                  <p className="font-semibold text-cocoa-900">{formatINR(item.price * qty)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-cream-200 px-5 py-5">
            <div className="flex justify-between text-lg font-bold text-cocoa-900">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
            <a
              href="#contact"
              onClick={close}
              className="mt-4 block rounded-full bg-berry-600 py-3.5 text-center font-semibold text-white hover:bg-berry-500"
            >
              Checkout &amp; send order
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
