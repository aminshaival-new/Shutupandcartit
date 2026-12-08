# ShutUpAndCartIt 🛒⚡

**"Stop Scrolling. Start Carting."**

A premium, award-worthy affiliate-commerce platform built with Next.js 16, TypeScript, Tailwind CSS 4, Framer Motion, and Supabase.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, SSG) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Database | Supabase (PostgreSQL + Vector) |
| Auth | Supabase Auth + Google OAuth |
| Deployment | Netlify |

---

## Quick Start

```bash
cp .env.local.example .env.local
# Fill in Supabase credentials
npm install
npm run dev
```

Open http://localhost:3000

---

## Pages

- `/` – Homepage with hero, products, trending, categories, deals, blog
- `/products` – Filterable product grid
- `/products/[slug]` – Product detail with gallery, pros/cons, reviews
- `/deals` – Flash deals, today's deals, countdowns
- `/blog` – Article listing
- `/blog/[slug]` – Blog post with related products
- `/newsletter` – Premium signup page
- `/auth/login` – Login with Google OAuth
- `/auth/register` – Registration
- `/admin` – Admin dashboard
- `/admin/products` – Product management
- `/admin/analytics` – Click and revenue analytics

---

## Setup Supabase

1. Create project at supabase.com
2. Run `supabase-schema.sql` in SQL editor
3. Enable Google OAuth in Auth settings
4. Add credentials to `.env.local`

---

## Deployment (Netlify)

1. Push to GitHub
2. Connect to Netlify
3. Build: `npm run build`, Publish: `.next`
4. Add env vars, deploy

---

## Production Launch

Click **"CLEAR ALL DEMO DATA"** in the admin panel before going live.

Built with obsession ⚡
