# Arooran Bakery — Thiruvarur

Landing page built with Next.js (App Router) + Tailwind CSS.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Where things live

- `src/lib/site.ts` — bakery details (phone, email, address, hours), menu items, prices, images
- `src/components/` — Navbar, Hero, MenuGrid, OrderSection, Contact, CartDrawer, InquiryForm
- `src/app/api/order/route.ts` — receives order/contact forms and emails them

## Email delivery (orders → bbabieunab@gmail.com)

Copy `.env.example` to `.env.local`.

**Option A (recommended): Gmail App Password**
1. Turn on 2-Step Verification on the Gmail account.
2. Create an App Password at https://myaccount.google.com/apppasswords
3. Set `SMTP_USER=bbabieunab@gmail.com` and `SMTP_PASS=<16-char app password>`.

**Option B (zero config):** leave `SMTP_USER`/`SMTP_PASS` empty. Messages are relayed through
FormSubmit.co. The very first submission sends an activation email to the inbox. Click
"Activate" once, and all later orders arrive normally.

Customers can also order via the WhatsApp button or by calling 80568 62946.
