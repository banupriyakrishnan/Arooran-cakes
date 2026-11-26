"use client";

import Image from "next/image";
import { MENU, formatINR } from "@/lib/site";
import { useCart } from "./CartContext";

export default function MenuGrid() {
  const { add, lastAdded } = useCart();

  return (
    <section id="menu" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-berry-600">Our Signatures</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-cocoa-900 sm:text-4xl">Baked fresh, loved always</h2>
          <p className="mt-4 text-cocoa-700">
            Cakes and pastries our Thiruvarur customers keep coming back for. Add them to your cart and send us your order.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {MENU.map((item) => {
            const added = lastAdded === item.id;
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-cream-200 bg-cream-50 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cocoa-900/10"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-berry-600 shadow">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold text-cocoa-900">{item.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa-500">{item.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <p>
                      <span className="text-2xl font-bold text-cocoa-900">{formatINR(item.price)}</span>
                      <span className="ml-1 text-xs text-cocoa-500">{item.unit}</span>
                    </p>
                    <button
                      onClick={() => add(item.id)}
                      className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-95 ${
                        added ? "bg-green-600 text-white" : "bg-cocoa-800 text-cream-50 hover:bg-berry-600"
                      }`}
                    >
                      {added ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
