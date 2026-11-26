"use client";

import { useEffect, useState } from "react";
import { SITE, formatINR } from "@/lib/site";
import { useCart } from "./CartContext";

type Kind = "order" | "contact";
type Fields = { name: string; phone: string; email: string; date: string; message: string };
type Errors = Partial<Record<keyof Fields | "cart", string>>;

const localDate = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const EMPTY: Fields = { name: "", phone: "", email: "", date: "", message: "" };

function validate(f: Fields, kind: Kind, cartCount: number): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  const digits = f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = "Enter a valid 10-digit mobile number.";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = "Enter a valid email address.";
  if (kind === "contact" && f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  if (kind === "order") {
    if (cartCount === 0 && f.message.trim().length < 5) e.cart = "Add items from the menu or describe your order below.";
    if (!f.date) e.date = "Choose a pickup / delivery date.";
    else if (f.date < localDate()) e.date = "Date can't be in the past.";
  }
  return e;
}

const inputCls = (err?: string) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-cocoa-900 outline-none transition placeholder:text-cocoa-500/60 focus:ring-4 ${
    err ? "border-red-400 focus:ring-red-100" : "border-cream-200 focus:border-berry-500 focus:ring-berry-100"
  }`;

export default function InquiryForm() {
  const { lines, total, count, clear } = useCart();
  // Becomes an order form automatically when the cart has items.
  const kind: Kind = lines.length > 0 ? "order" : "contact";
  const [sentKind, setSentKind] = useState<Kind>("contact");
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [today, setToday] = useState<string | undefined>();

  // eslint-disable-next-line react-hooks/set-state-in-effect -- date must be read on the client, not at prerender
  useEffect(() => setToday(localDate()), []);

  const set = (k: keyof Fields) => (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setF((p) => ({ ...p, [k]: ev.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const cartText = lines.map((l) => `${l.qty} × ${l.item.name} (${formatINR(l.item.price * l.qty)})`).join("\n");

  const whatsappHref = () => {
    const parts = [
      `Hello ${SITE.name}! I'd like to ${kind === "order" ? "place an order" : "make an enquiry"}.`,
      f.name && `Name: ${f.name}`,
      f.phone && `Phone: ${f.phone}`,
      kind === "order" && lines.length > 0 && `Order:\n${cartText}\nTotal: ${formatINR(total)}`,
      f.date && `Date: ${f.date}`,
      f.message && `Note: ${f.message}`,
    ].filter(Boolean);
    return `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(parts.join("\n"))}`;
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(f, kind, count);
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          ...f,
          items: kind === "order" ? lines.map((l) => ({ name: l.item.name, qty: l.qty, price: l.item.price })) : [],
          total: kind === "order" ? total : 0,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setSentKind(kind);
      setStatus("sent");
      setF(EMPTY);
      if (kind === "order") clear();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-green-200 bg-green-50 p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-600 text-2xl text-white">✓</div>
        <h3 className="mt-4 font-display text-2xl font-semibold text-cocoa-900">
          {sentKind === "order" ? "Order received!" : "Message sent!"}
        </h3>
        <p className="mt-2 text-sm text-cocoa-700">
          Thank you. We&apos;ll call you back shortly to confirm. For anything urgent, ring{" "}
          <a className="font-semibold text-berry-600" href={`tel:+${SITE.phoneIntl}`}>
            {SITE.phoneDisplay}
          </a>
          .
        </p>
        <button onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-cocoa-800 underline">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {kind === "order" && (
        <div className={`rounded-2xl border p-4 ${errors.cart ? "border-red-300 bg-red-50" : "border-cream-200 bg-cream-50"}`}>
          <p className="text-xs font-semibold uppercase tracking-wider text-cocoa-500">Your cart</p>
          {lines.length === 0 ? (
            <p className="mt-2 text-sm text-cocoa-700">
              Empty —{" "}
              <a href="#menu" className="font-semibold text-berry-600 underline">
                pick from the menu
              </a>{" "}
              or describe your order in the notes.
            </p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm text-cocoa-800">
              {lines.map((l) => (
                <li key={l.item.id} className="flex justify-between gap-4">
                  <span>
                    {l.qty} × {l.item.name}
                  </span>
                  <span className="font-medium">{formatINR(l.qty * l.item.price)}</span>
                </li>
              ))}
              <li className="flex justify-between border-t border-cream-200 pt-2 font-bold text-cocoa-900">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </li>
            </ul>
          )}
          {errors.cart && <p className="mt-2 text-xs text-red-600">{errors.cart}</p>}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={errors.name}>
          <input value={f.name} onChange={set("name")} className={inputCls(errors.name)} placeholder="Your name" autoComplete="name" />
        </Field>
        <Field label="Mobile number" error={errors.phone}>
          <input
            value={f.phone}
            onChange={set("phone")}
            className={inputCls(errors.phone)}
            placeholder="98XXXXXXXX"
            inputMode="tel"
            autoComplete="tel"
          />
        </Field>
      </div>

      <div className={`grid gap-4 ${kind === "order" ? "sm:grid-cols-2" : ""}`}>
        <Field label="Email (optional)" error={errors.email}>
          <input
            value={f.email}
            onChange={set("email")}
            type="email"
            className={inputCls(errors.email)}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </Field>
        {kind === "order" && (
          <Field label="Pickup / delivery date" error={errors.date}>
            <input value={f.date} onChange={set("date")} type="date" min={today} className={inputCls(errors.date)} />
          </Field>
        )}
      </div>

      <Field label={kind === "order" ? "Notes (message on cake, flavour, delivery address…)" : "Message"} error={errors.message}>
        <textarea
          value={f.message}
          onChange={set("message")}
          rows={4}
          className={inputCls(errors.message)}
          placeholder={kind === "order" ? "e.g. 1 kg Black Forest, 'Happy Birthday Priya'" : "Your order or question, e.g. 1 kg Black Forest for Saturday"}
        />
      </Field>

      {status === "error" && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          Sorry, we couldn&apos;t send that right now. Please try WhatsApp or call {SITE.phoneDisplay}.
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "sending"}
          className="flex-1 rounded-full bg-berry-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-berry-600/20 transition hover:bg-berry-500 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : kind === "order" ? "Send Order by Email" : "Send Message"}
        </button>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white transition hover:brightness-95"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
          </svg>
          WhatsApp
        </a>
      </div>
    </form>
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
