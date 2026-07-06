# Atlas Client

A premium, dark-themed licensing & dashboard platform, built with Next.js 15, TypeScript,
Tailwind CSS, Prisma, NextAuth (Auth.js v5), and Stripe.

> **Original design.** This project uses an original name, brand, and visual design. No
> copyrighted assets, logos, or code from any third-party product were copied — only the
> general category of "premium client dashboard" layout was used as inspiration.

## Stack

- Next.js 15 (App Router) + React 18 + TypeScript
- Tailwind CSS + Framer Motion + Radix UI primitives (shadcn-style components)
- Prisma ORM + PostgreSQL
- Auth.js (NextAuth v5) — email/password, Discord OAuth, Google OAuth
- Stripe — subscriptions, one-time payments, customer portal, webhooks

## Getting started

```bash
npm install
cp .env.example .env      # fill in real values
npx prisma migrate dev    # create the database schema
npx prisma db seed        # seed sample modules, a release, and an admin user
npm run dev
```

Visit `http://localhost:3000`.

**Seeded admin login:** `admin@atlasclient.app` / `ChangeMe123!` — change this password
immediately in any real deployment.

## Environment variables

See `.env.example` for the full list. At minimum you need:

- `DATABASE_URL` — PostgreSQL connection string (e.g. from Neon, Supabase, or Railway)
- `AUTH_SECRET` — random 32-byte base64 string (`openssl rand -base64 32`)
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_MONTHLY`, `STRIPE_PRICE_LIFETIME`
- OAuth credentials for Discord/Google if you want social login

## Stripe webhook (local dev)

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the printed `whsec_...` value into `STRIPE_WEBHOOK_SECRET`.

## Project structure

```
prisma/
  schema.prisma        # full data model: users, licenses, HWIDs, subscriptions,
                        # payments, invoices, downloads, modules, news, audit logs...
  seed.ts               # sample data + admin account

src/
  app/
    page.tsx                       # landing page
    (auth)/login|register|...      # auth pages
    dashboard/                     # protected dashboard (server-guarded layout)
      downloads/ licenses/ modules/ account/ billing/ admin/
    api/
      auth/...                     # NextAuth handler + register/verify/reset routes
      licenses/...                 # license CRUD + HWID activate/deactivate
      stripe/...                   # checkout, customer portal, webhook
      admin/...                    # admin-only user & analytics endpoints
      support/tickets               # contact form → support ticket

  components/
    landing/   # Hero, Features, Stats, Pricing, Testimonials, FAQ, Footer, Navbar
    dashboard/ # Sidebar, StatCard
    ui/        # Button, Card, Badge, Input, Label, Progress (shadcn-style primitives)

  lib/
    auth.ts        # Auth.js configuration
    stripe.ts       # Stripe client + plan definitions
    prisma.ts       # Prisma client singleton
    admin-guard.ts  # server-side admin check helper
    utils.ts        # cn(), license key generator, formatters
```

## Security notes already implemented

- Every dashboard route is guarded **server-side** in `dashboard/layout.tsx`, not just hidden
  client-side, plus a `middleware.ts` check as defense in depth.
- Every mutating API route re-validates the session and ownership (e.g. a user can only
  reset HWIDs on their own license — checked by `userId` match, not just by knowing the id).
- Admin routes use a dedicated `requireAdmin()` helper checked on the server.
- Passwords are hashed with bcrypt (cost factor 12); HWIDs are hashed with SHA-256 before
  storage so raw hardware fingerprints never sit in the database.
- Stripe webhooks verify the signature before processing any event.
- Input is validated with Zod on every API route that accepts a body.
- A basic in-memory rate limiter guards the registration endpoint — swap this for a durable
  store (Redis/Upstash) before production traffic.

## Still to wire up before shipping

- Real email delivery (Resend is installed as a dependency; the verification/reset routes
  currently create tokens but the "send email" step is a `TODO` — plug in your API key).
- Discord webhook notifications for new sales/tickets (`DISCORD_WEBHOOK_URL` is read from env
  but not yet called anywhere — add a small `lib/discord.ts` helper).
- Coupon code redemption tracking (the `CouponCode` model exists; increment `timesRedeemed`
  in the checkout route once you validate real Stripe coupon IDs).
- 2FA enrollment flow (schema has `twoFactorEnabled`/`twoFactorSecret`; add a TOTP setup page).
- Replace the placeholder Terms/Privacy copy with counsel-reviewed text.
- Add pagination to the admin user table once your user base grows past ~25 users.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import it in Vercel.
3. Add all environment variables from `.env.example` in the Vercel project settings.
4. Point `DATABASE_URL` at a production Postgres instance (Neon/Supabase/RDS all work).
5. Run `npx prisma migrate deploy` against production (via a one-off Vercel build step or
   locally with the production `DATABASE_URL`).
6. Add your Stripe webhook endpoint (`https://yourdomain.com/api/stripe/webhook`) in the
   Stripe Dashboard and copy the signing secret into `STRIPE_WEBHOOK_SECRET`.
