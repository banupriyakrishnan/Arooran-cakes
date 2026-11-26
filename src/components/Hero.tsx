import Image from "next/image";
import { HERO_IMAGE, SITE } from "@/lib/site";

const STATS = [
  ["100%", "Fresh daily"],
  ["50+", "Cake designs"],
  ["Same day", "Pickup orders"],
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-24 lg:pt-28">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-cream-200/70 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-berry-100/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:pb-24">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-cream-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-berry-600">
            <span className="h-1.5 w-1.5 rounded-full bg-berry-600" /> Freshly baked in Thiruvarur
          </p>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight text-cocoa-900 sm:text-5xl lg:text-6xl">
            Every slice tells a <span className="italic text-berry-600">sweet</span> story.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base text-cocoa-700 sm:text-lg lg:mx-0">
            Hand-crafted cakes, buttery pastries and celebration bakes, made with pure ingredients every morning at
            Arooran Bakery in the heart of the temple town.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href="#contact"
              className="w-full rounded-full bg-berry-600 px-8 py-3.5 text-center font-semibold text-white shadow-lg shadow-berry-600/30 transition hover:-translate-y-0.5 hover:bg-berry-500 sm:w-auto"
            >
              Order Now
            </a>
            <a
              href="#menu"
              className="w-full rounded-full bg-cocoa-800 px-8 py-3.5 text-center font-semibold text-cream-50 shadow-lg shadow-cocoa-900/20 transition hover:-translate-y-0.5 hover:bg-cocoa-900 sm:w-auto"
            >
              View Menu
            </a>
          </div>
          <p className="mt-4 text-sm text-cocoa-700">
            Prefer to talk?{" "}
            <a href={`tel:+${SITE.phoneIntl}`} className="font-semibold text-berry-600 hover:underline">
              Call {SITE.phoneDisplay}
            </a>{" "}
            or{" "}
            <a
              href={`https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent("Hello Arooran Bakery! I'd like to place an order.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-green-700 hover:underline"
            >
              WhatsApp us
            </a>
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-cream-200 pt-6 text-center lg:text-left">
            {STATS.map(([k, v]) => (
              <div key={v}>
                <dt className="font-display text-xl font-bold text-cocoa-900 sm:text-2xl">{k}</dt>
                <dd className="text-xs text-cocoa-500 sm:text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-cream-200 shadow-2xl shadow-cocoa-900/20 sm:aspect-square lg:aspect-[4/5]">
            <Image
              src={HERO_IMAGE}
              alt="Chocolate truffle cake with ganache drip"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-6">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-berry-100 text-xl" aria-hidden>
              🎂
            </span>
            <div>
              <p className="text-sm font-semibold text-cocoa-900">Custom cakes</p>
              <p className="text-xs text-cocoa-500">Order 24 hrs ahead</p>
            </div>
          </div>
          <div className="absolute -right-2 top-6 rounded-2xl bg-cocoa-800 px-4 py-3 text-cream-50 shadow-xl sm:-right-6">
            <p className="text-xs uppercase tracking-wider text-cream-200">Baked</p>
            <p className="font-display text-xl font-bold">Since dawn</p>
          </div>
        </div>
      </div>
    </section>
  );
}
