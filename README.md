## Dollika — UK Boutique Ragdoll Cattery

This is a custom-designed, minimalist Apple/Nordic–inspired marketing site for **Dollika**, a small UK Ragdoll cattery.  
Stack: **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + next/font + next/image**.

The site is intentionally calm, structured and low‑noise — no starter UI remains from `create-next-app`.

---

## 1. Running the project locally

### Prerequisites

- Node.js 18+ (recommended LTS)
- npm (comes with Node)

### Install dependencies

```bash
npm install
```

### Start the dev server

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

The main routes are:

- `/` – Home / hero, value cards, featured cats, AI lab teaser
- `/cats` – Grid of resident cats
- `/cats/[slug]` – Cat detail pages (e.g. `dollika-luna`)
- `/kittens` – Sample litters, statuses, adoption process, waitlist CTA
- `/about` – Philosophy and home environment
- `/faq` – Common questions
- `/contact` – Contact + waitlist form (posts to `/api/waitlist`)
- `/ai` – “Dollika Lab” tools (name generator + 7‑day care checklist)
- `/privacy`, `/terms`, `/cookies`, `/disclaimer` – Legal pages

---

## 2. Project structure (high level)

- `src/app/layout.tsx` – Global shell, fonts, header, footer, base metadata
- `src/app/page.tsx` – Home / hero + value cards + featured cats + AI teaser
- `src/app/cats` – List + dynamic detail pages
- `src/app/kittens` – Sample litters and adoption flow
- `src/app/contact` – Waitlist/contact form (client component)
- `src/app/ai` – Client tools for naming and care checklist
- `src/app/api/waitlist/route.ts` – Waitlist API (Supabase or local fallback)
- `src/app/robots.ts` – Robots configuration
- `src/app/sitemap.ts` – Sitemap (includes cat detail routes)
- `src/components/layout/*` – Header, footer, page sections
- `src/components/ui/*` – Buttons, badges and small primitives
- `src/data/*` – Virtual cats and sample litter data
- `src/lib/localWaitlistStore.ts` – In‑memory waitlist fallback store
- `supabase/waitlist_schema.sql` – SQL schema for Supabase table

---

## 3. Waitlist system & Supabase setup

The contact form on `/contact` submits to `/api/waitlist` with:

- `name` (required)
- `email` (required)
- `phone`
- `experience_level`
- `budget_range`
- `preferred_colour`
- `has_children`
- `message`

### Behaviour

- If **Supabase env vars exist**, the API writes to a `waitlist` table via Supabase REST.
- Otherwise it writes to an **in‑memory fallback array** (for local/dev experimentation).

### Environment variables

Set these in `.env.local` (local dev) and in Vercel project settings (Production / Preview):

```bash
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=https://your-vercel-domain-or-custom-domain
```

- `SUPABASE_SERVICE_ROLE_KEY` must be kept **secret** (server-side only).
- `NEXT_PUBLIC_SITE_URL` is used for sitemap and robots metadata.

### Supabase schema

In Supabase SQL editor, run:

```sql
-- see supabase/waitlist_schema.sql in this repo
```

The file `supabase/waitlist_schema.sql` contains:

- `public.waitlist` table definition and columns
- RLS enabled
- A policy that allows inserts via the service role

Once applied, submissions will appear in that table whenever the env vars are present.

---

## 4. Images & brand assets

The site ships with **neutral placeholders** so you can drop in real photography:

- Hero / brand imagery: `public/hero/*` (you can create your own structure)
- Cat portraits and galleries: `public/cats/*`

Update the paths in:

- `src/data/cats.ts` (`heroImage` and `gallery` fields)

Recommended guidelines:

- Use high‑quality, calm imagery with soft backgrounds.
- Favour natural light and minimal clutter.
- Keep aspect ratios close to **4:3** for hero and gallery images.

`next/image` is used throughout for performance and responsive behaviour.

---

## 5. Deploying to Vercel

This project is designed to deploy cleanly to Vercel.

### One‑click / standard deployment

1. Push this project to GitHub/GitLab/Bitbucket.
2. In Vercel, **New Project → Import** your repo.
3. Ensure:
   - Framework preset: **Next.js**
   - Build command: `next build` (default)
   - Output directory: `.next` (default)
4. Add the environment variables from section 3 in the Vercel **Environment Variables** UI.
5. Deploy.

Vercel will:

- Build the App Router project with TypeScript
- Serve `/robots.txt` and `/sitemap.xml` automatically from `src/app`
- Handle dynamic routes for `/cats/[slug]`

---

## 6. Notes on customisation

- **Design tokens**: Found in `src/app/globals.css` (`card`, `card-soft`, radii, base colours).
- **Typography**: `Playfair Display` for headings and `Manrope` for body text via `next/font` in `src/app/layout.tsx`.
- **Navigation**: Edit links or structure in `src/components/layout/Header.tsx`.
- **Copy**: All marketing and FAQ content lives directly in the relevant page components for easy editing.

The entire layout and components are intentionally minimal and can be extended as the cattery grows (blog, testimonials, more tools, etc.).

