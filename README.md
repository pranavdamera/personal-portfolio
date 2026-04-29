# Personal Portfolio Foundation

Production-quality Next.js portfolio starter for a Computer Engineering student building AI systems across climate, healthcare, and physical-world verification.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit Content

All portfolio content is in one file:

- `data/site.ts`

Update projects, reports, writing posts, timeline items, video embeds, contact links, and CTA links there without touching component logic.

## Routes Included

- `/` Home page with all sections
- `/projects/[slug]` Individual project case-study pages
- `/writing/[slug]` Individual writing pages
- `/resume` Resume placeholder page

## Build and Verify

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Keep defaults (`npm install`, `npm run build`, output `.next`).
4. Deploy.

For updates, push to your connected branch and Vercel will redeploy automatically.
