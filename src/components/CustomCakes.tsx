"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CUSTOM_GALLERY, MENU, SITE } from "@/lib/site";

const OCCASIONS = ["Birthday", "Wedding", "Engagement", "Anniversary", "Baby shower", "Festival / Pooja", "Corporate", "Other"];
const WEIGHTS = ["½ kg", "1 kg", "1½ kg", "2 kg", "3 kg", "5 kg+"];
const FLAVOURS = [
  ...MENU.filter((m) => m.unit === "per ½ kg").map((m) => m.name.replace(/^Classic /, "")),
  "Other (describe below)",
];

type Fields = {
  name: string;
  phone: string;
  email: string;
  occasion: string;
  weight: string;
  flavour: string;
  date: string;
  eggless: boolean;
  cakeText: string;
  design: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  occasion: "Birthday",
  weight: "1 kg",
  flavour: FLAVOURS[0],
  date: "",
  eggless: false,
  cakeText: "",
  design: "",
};

const localDate = (offsetDays = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  const digits = f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Enter a valid 10-digit mobile number.";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = "Enter a valid email address.";
  if (!f.date) e.date = "Choose the date you need the cake.";
  else if (f.date < localDate(1)) e.date = "Custom cakes need at least 24 hours. Pick tomorrow or later.";
  if (f.cakeText.length > 60) e.cakeText = "Keep the cake message under 60 characters.";
  if (f.design.trim().length < 15) e.design = "Tell us a little about your design (at least 15 characters).";
  return e;
}

const inputCls = (err?: string) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-cocoa-900 outline-none transition placeholder:text-cocoa-500/60 focus:ring-4 ${
    err ? "border-red-400 focus:ring-red-100" : "border-cream-200 focus:border-berry-500 focus:ring-berry-100"
  }`;

export default function CustomCakes() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [minDate, setMinDate] = useState<string | undefined>();

  // eslint-disable-next-line react-hooks/set-state-in-effect -- date must be read on the client, not at prerender
  useEffect(() => setMinDate(localDate(1)), []);

  const set =
    (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const v = ev.target instanceof HTMLInputElement && ev.target.type === "checkbox" ? ev.target.checked : ev.target.value;
      setF((p) => ({ ...p, [k]: v }));
      if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    };

  const details = () => ({
    Occasion: f.occasion,
    Weight: f.weight,
    Flavour: f.flavour,
    Eggless: f.eggless ? "Yes" : "No",
    "Message on cake": f.cakeText || "-",
  });

  const whatsappHref = () => {
    const text = [
      `Hello ${SITE.name}! I'd like a custom cake.`,
      f.name && `Name: ${f.name}`,
      ...Object.entries(details()).map(([k, v]) => `${k}: ${v}`),
      f.date && `Needed on: ${f.date}`,
      f.design && `Design: ${f.design}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(text)}`;
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "custom",
          name: f.name,
          phone: f.phone,
          email: f.email,
          date: f.date,
          message: f.design,
          details: details(),
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("sent");
      setF(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="custom" className="relative overflow-hidden bg-cream-100 py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-berry-100 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-berry-600">Customised Cakes</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-cocoa-900 sm:text-4xl">Your idea, our oven</h2>
          <p className="mt-4 text-cocoa-700">
            Photo cakes, theme cakes, tiered wedding cakes or a simple name on a classic. Tell us what you have in
            mind and we&apos;ll bake it, eggless too.
          </p>

          <ul className="mt-6 space-y-3 text-sm text-cocoa-800">
            {[
              "Any flavour from our menu, any size from ½ kg up",
              "Theme, photo-print and multi-tier designs",
              "Eggless options available",
              "Order at least 24 hours ahead",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-berry-600 text-[11px] text-white">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {CUSTOM_GALLERY.map((g, i) => (
              <div
                key={g.src}
                className={`relative overflow-hidden rounded-2xl bg-cream-200 ${i === 0 ? "col-span-2 aspect-[2/1]" : "aspect-square"}`}
              >
                <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 400px, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-cream-200 bg-white p-6 shadow-xl shadow-cocoa-900/5 sm:p-8 lg:col-span-3">
          {status === "sent" ? (
            <div className="py-10 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-600 text-2xl text-white">✓</div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-cocoa-900">Request received!</h3>
              <p className="mt-2 text-sm text-cocoa-700">
                We&apos;ll call you to confirm the design and price. Urgent? Ring{" "}
                <a className="font-semibold text-berry-600" href={`tel:+${SITE.phoneIntl}`}>
                  {SITE.phoneDisplay}
                </a>
                .
              </p>
              <button onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-cocoa-800 underline">
                Request another cake
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <h3 className="font-display text-2xl font-semibold text-cocoa-900">Design your cake</h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" error={errors.name}>
                  <input value={f.name} onChange={set("name")} className={inputCls(errors.name)} placeholder="Your name" autoComplete="name" />
                </Field>
                <Field label="Mobile number" error={errors.phone}>
                  <input value={f.phone} onChange={set("phone")} className={inputCls(errors.phone)} placeholder="98XXXXXXXX" inputMode="tel" autoComplete="tel" />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Occasion">
                  <select value={f.occasion} onChange={set("occasion")} className={inputCls()}>
                    {OCCASIONS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Weight">
                  <select value={f.weight} onChange={set("weight")} className={inputCls()}>
                    {WEIGHTS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Flavour">
                  <select value={f.flavour} onChange={set("flavour")} className={inputCls()}>
                    {FLAVOURS.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Needed on" error={errors.date}>
                  <input value={f.date} onChange={set("date")} type="date" min={minDate} className={inputCls(errors.date)} />
                </Field>
                <Field label="Email (optional)" error={errors.email}>
                  <input value={f.email} onChange={set("email")} type="email" className={inputCls(errors.email)} placeholder="you@example.com" autoComplete="email" />
                </Field>
              </div>

              <Field label="Message on the cake (optional)" error={errors.cakeText}>
                <input
                  value={f.cakeText}
                  onChange={set("cakeText")}
                  maxLength={60}
                  className={inputCls(errors.cakeText)}
                  placeholder="e.g. Happy 5th Birthday Aadhya"
                />
              </Field>

              <Field label="Describe your design" error={errors.design}>
                <textarea
                  value={f.design}
                  onChange={set("design")}
                  rows={6}
                  maxLength={1500}
                  className={inputCls(errors.design)}
                  placeholder="Theme, colours, number of tiers, toppers, photo print, decorations, delivery address… Share reference pictures with us on WhatsApp."
                />
                <span className="mt-1 block text-right text-xs text-cocoa-500">{f.design.length}/1500</span>
              </Field>

              <label className="flex items-center gap-3 text-sm text-cocoa-800">
                <input type="checkbox" checked={f.eggless} onChange={set("eggless")} className="h-4 w-4 accent-berry-600" />
                I want an eggless cake
              </label>

              {status === "error" && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  Sorry, we couldn&apos;t send that right now. Please try WhatsApp or call {SITE.phoneDisplay}.
                </p>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="flex-1 rounded-full bg-berry-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-berry-600/20 transition hover:bg-berry-500 disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Request Custom Cake"}
                </button>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-full bg-[#25D366] px-6 py-3.5 text-center font-semibold text-white transition hover:brightness-95"
                >
                  Send photos on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-cocoa-800">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
