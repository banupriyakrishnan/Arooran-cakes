"use client";

import { useEffect, useState } from "react";
import { useCart } from "./CartContext";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Menu" },
  { href: "#contact", label: "Order Now", cta: true },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, open } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled || menuOpen ? "bg-cream-50/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-20">
        <a href="#home" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-cocoa-800 text-cream-100">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path
                d="M4 20h16M5 20v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M5 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 5 0M12 12V8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M12 4.5c.8.9.8 1.7 0 2.4-.8-.7-.8-1.5 0-2.4Z" fill="currentColor" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold text-cocoa-900">Arooran</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.25em] text-berry-600">
              Bakery · Thiruvarur
            </span>
          </span>
        </a>

        <div className="flex items-center gap-1 md:gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={
                    l.cta
                      ? "rounded-full bg-berry-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-berry-500"
                      : "text-sm font-medium text-cocoa-700 transition hover:text-berry-600"
                  }
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={open}
            className="relative grid h-10 w-10 place-items-center rounded-full text-cocoa-800 transition hover:bg-cream-200"
            aria-label={`Open cart, ${count} items`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="20" r="1.2" />
              <circle cx="17" cy="20" r="1.2" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-berry-600 px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </button>

          <button
            className="grid h-10 w-10 place-items-center rounded-full text-cocoa-800 transition hover:bg-cream-200 md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </nav>

      <div className={`overflow-hidden transition-[max-height] duration-300 md:hidden ${menuOpen ? "max-h-96" : "max-h-0"}`}>
        <ul className="space-y-1 border-t border-cream-200 px-4 pb-5 pt-3">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className={
                  l.cta
                    ? "mt-2 block rounded-xl bg-berry-600 px-4 py-3 text-center font-semibold text-white"
                    : "block rounded-xl px-4 py-3 font-medium text-cocoa-800 hover:bg-cream-100"
                }
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
