import { SITE } from "@/lib/site";
import InquiryForm from "./InquiryForm";

export default function Contact() {
  return (
    <section id="contact" className="bg-cocoa-900 py-20 text-cream-50 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-berry-500">Order &amp; Contact</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Order your favourites</h2>
          <p className="mt-4 text-cream-200/80">Send your order here, call us, or drop in for a warm puff. We confirm every order by phone.</p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-3xl bg-cocoa-800 p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <span aria-hidden>📍</span> Address
                </h3>
                <address className="mt-3 text-sm not-italic leading-relaxed text-cream-200/90">
                  {SITE.address.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Arooran+Bakery+Thiruvarur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-semibold text-berry-500 hover:underline"
                >
                  Get directions →
                </a>
              </div>
              <div className="rounded-3xl bg-cocoa-800 p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <span aria-hidden>🕖</span> Opening hours
                </h3>
                <dl className="mt-3 space-y-2 text-sm">
                  {SITE.hours.map((h) => (
                    <div key={h.day}>
                      <dt className="text-cream-200/70">{h.day}</dt>
                      <dd className="font-semibold">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="rounded-3xl bg-cocoa-800 p-6">
              <h3 className="font-display text-lg font-semibold">Reach us directly</h3>
              <div className="mt-3 flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
                <a href={`tel:+${SITE.phoneIntl}`} className="font-semibold hover:text-berry-500">
                  📞 {SITE.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent("Hello Arooran Bakery! I'd like to place an order.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-berry-500"
                >
                  💬 WhatsApp
                </a>
                <a href={`mailto:${SITE.email}`} className="break-all font-semibold hover:text-berry-500">
                  ✉️ {SITE.email}
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-cocoa-700">
              <iframe
                title="Arooran Bakery location on Google Maps"
                src="https://www.google.com/maps?q=Thiruvarur,+Tamil+Nadu&output=embed"
                className="h-64 w-full grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="rounded-3xl bg-cream-50 p-6 text-cocoa-900 sm:p-8">
            <h3 className="mb-6 font-display text-2xl font-semibold">Order or send a message</h3>
            <p className="-mt-4 mb-6 text-sm text-cocoa-500">Items you add to the cart appear here automatically.</p>
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
