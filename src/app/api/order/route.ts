import nodemailer from "nodemailer";
import { SITE } from "@/lib/site";

type Item = { name: string; qty: number; price: number };
type Payload = {
  kind: "order" | "contact" | "custom";
  name: string;
  phone: string;
  email?: string;
  date?: string;
  message?: string;
  items?: Item[];
  total?: number;
  details?: Record<string, string>;
};

const TO = process.env.ORDER_EMAIL || SITE.email;
const inr = (n: number) => `Rs. ${n.toLocaleString("en-IN")}`;
const clean = (s: unknown, max = 1000) => (typeof s === "string" ? s.trim().slice(0, max) : "");

function validate(body: unknown): Payload | string {
  if (!body || typeof body !== "object") return "Invalid request";
  const b = body as Record<string, unknown>;
  const kind = b.kind === "order" || b.kind === "custom" ? b.kind : "contact";
  const name = clean(b.name, 100);
  const phone = clean(b.phone, 20);
  const email = clean(b.email, 200);
  if (name.length < 2) return "Name is required";
  if (!/^(\+?91)?[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ""))) return "Valid phone is required";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "Invalid email";
  const items = Array.isArray(b.items)
    ? (b.items as Item[]).slice(0, 50).map((i) => ({
        name: clean(i?.name, 100),
        qty: Math.max(0, Math.min(99, Number(i?.qty) || 0)),
        price: Math.max(0, Number(i?.price) || 0),
      }))
    : [];
  return {
    kind,
    name,
    phone,
    email,
    date: clean(b.date, 20),
    message: clean(b.message, 2000),
    details:
      b.details && typeof b.details === "object"
        ? Object.fromEntries(
            Object.entries(b.details as Record<string, unknown>)
              .slice(0, 12)
              .map(([k, v]) => [clean(k, 40), clean(v, 200)]),
          )
        : undefined,
    items,
    total: items.reduce((s, i) => s + i.qty * i.price, 0),
  };
}

function compose(p: Payload) {
  const label = { order: "New cake order", custom: "Custom cake request", contact: "New enquiry" }[p.kind];
  const subject = `${label} from ${p.name} – ${SITE.name}`;
  const lines = [
    `Type: ${label}`,
    `Name: ${p.name}`,
    `Phone: ${p.phone}`,
    `Email: ${p.email || "-"}`,
    p.kind !== "contact" ? `Pickup / delivery date: ${p.date || "-"}` : "",
    ...(p.details ? Object.entries(p.details).map(([k, v]) => `${k}: ${v}`) : []),
    "",
    ...(p.items?.length
      ? ["Items:", ...p.items.map((i) => `  ${i.qty} x ${i.name} = ${inr(i.qty * i.price)}`), `Total: ${inr(p.total ?? 0)}`, ""]
      : []),
    p.kind === "custom" ? "Design details:" : "Message / notes:",
    p.message || "-",
  ].filter((l) => l !== null);
  return { subject, text: lines.join("\n") };
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }
  const p = validate(body);
  if (typeof p === "string") return new Response(p, { status: 400 });

  const { subject, text } = compose(p);

  try {
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      // Preferred: send through your own Gmail / SMTP account (see README).
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT || 465),
        secure: Number(process.env.SMTP_PORT || 465) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: `"${SITE.name} Website" <${process.env.SMTP_USER}>`,
        to: TO,
        replyTo: p.email || undefined,
        subject,
        text,
      });
    } else {
      // Zero-config fallback: FormSubmit relays the message to the bakery inbox.
      // The first submission sends an activation email to TO that must be confirmed once.
      const origin = req.headers.get("origin") || new URL(req.url).origin;
      const res = await fetch(`https://formsubmit.co/ajax/${TO}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json", Origin: origin, Referer: origin + "/" },
        body: JSON.stringify({
          _subject: subject,
          _template: "box",
          _captcha: "false",
          name: p.name,
          phone: p.phone,
          email: p.email || undefined,
          message: text,
        }),
      });
      if (!res.ok) throw new Error(`FormSubmit ${res.status}`);
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Failed to send order email:", err);
    return new Response("Could not send email", { status: 502 });
  }
}
