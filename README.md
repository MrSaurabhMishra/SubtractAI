# Subtract — Subscription Manager

A high-fidelity SaaS for managing digital subscriptions (Next.js App Router, Tailwind, Shadcn-style UI, Framer Motion, Supabase).

## Features

- **Dashboard** — Zero-data onboarding, subscription table, monthly spending, savings
- **Analytics** — Cost-per-hour/day, usage trends, Healthy vs Wasting indicators, renewal progress, waste alert (red glow 7+ days unused)
- **Subscriptions** — Add/Edit modals, service logos (auto-fetch or initial letter), shared members, status (Active/Paused)
- **Daily Vibe Check** — Post-login overlay with sequential usage questions (funny/cringe/romantic), auto-updates “Last used” to today
- **Settings** — 30 countries locale (default Hindi/INR for India), notification toggles (email/push), profile edit and avatar upload
- **Data Export** — CSV and PDF
- **Shared Accounts** — Family/Team tab
- **Theme** — Light (Slate-50) / Dark (deep charcoal), 12px corners, Emerald for savings

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.local.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Run the migration in the Supabase SQL editor: copy contents of `supabase/migrations/20250208000000_initial.sql` and run it.
4. (Optional) Create a storage bucket named `avatars` with public read access if you want profile picture uploads.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
