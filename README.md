# VIRELLO GROUP S.R.L. — Corporate Website

Production-ready corporate site for VIRELLO GROUP S.R.L. (wholesale & brokerage). Dark corporate aesthetic, fullscreen slide-based UX, bilingual (EN/RO), order/lead forms, and minimal admin.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **TailwindCSS** + **Framer Motion**
- **React Hook Form** + **Zod**
- **Prisma** + **SQLite**
- **Nodemailer** (optional SMTP)

## Quick start

```bash
cp .env.example .env
# Edit .env: set ADMIN_USER, ADMIN_PASS, and optionally SMTP and DATABASE_URL

npm install
npx prisma migrate dev --name init
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Description |
|----------|-------------|
| `SITE_NAME` | Site name (e.g. VIRELLO GROUP) |
| `NEXT_PUBLIC_SITE_URL` | Full site URL for sitemap/OG |
| `ADMIN_USER` / `ADMIN_PASS` | Basic Auth for `/admin` and `GET /api/orders` |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Optional; if set, order/lead notifications are sent to `ADMIN_NOTIFY_EMAIL` |
| `ADMIN_NOTIFY_EMAIL` | Email for order/lead notifications |
| `DATABASE_URL` | Prisma DB URL (e.g. `file:./dev.db` for SQLite) |

## Pages

- `/` — Home (hero, what we do, verticals, how we work, geography, partners, CTA)
- `/activities` — CAEN activities (4690, 4619, 4639, 4673)
- `/catalog` — Categories and product showcase; add to request cart
- `/order` — Request cart + client form → POST `/api/order`
- `/contact` — Contact info + lead form → POST `/api/lead`
- `/privacy` — Privacy policy (GDPR-oriented)
- `/cookies` — Cookies policy + manage preferences
- `/admin` — Orders & leads list (Basic Auth); status update for orders

## API

- `POST /api/order` — Submit order (body: client fields + `items[]`). Validates with Zod, saves to DB, sends email if SMTP configured.
- `POST /api/lead` — Submit contact lead. Saves to DB, sends email if SMTP configured.
- `GET /api/orders` — List orders and leads (Basic Auth required).
- `GET /api/orders/[id]` — Order details (Basic Auth).
- `PATCH /api/orders/[id]` — Update order status (Basic Auth).

## Build & deploy

```bash
npm run build
npm start
```

- **Vercel**: Connect repo, set env vars, deploy. Use Vercel Postgres or external DB; for SQLite you need a file-based DB (e.g. on a Node server with writable disk).
- **Node (VPS)**: Set `DATABASE_URL` to a path for SQLite (e.g. `file:./prisma/data.db`), run `prisma migrate deploy`, then `npm start`.

## Cookies

First visit shows a consent banner (Accept all / Reject non-essential / Manage preferences). Choice is stored in `localStorage` and a cookie. Analytics/marketing scripts can be gated on consent (placeholder in code).

## License

Proprietary — VIRELLO GROUP S.R.L.
