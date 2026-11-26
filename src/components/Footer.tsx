import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-cocoa-800 bg-cocoa-900 py-8 text-center text-sm text-cream-200/70">
      <p>
        © 2026 {SITE.name}, Thiruvarur · Baked with love ·{" "}
        <a href={`tel:+${SITE.phoneIntl}`} className="hover:text-cream-50">
          {SITE.phoneDisplay}
        </a>
      </p>
    </footer>
  );
}
