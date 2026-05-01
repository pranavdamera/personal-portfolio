# Minimal Personal Site

Minimal personal portfolio for an AI systems builder focused on the physical world.

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React
- [Motion](https://motion.dev) (`motion` package, `motion/react` imports)
- shadcn-style helpers: `lib/utils.ts` (`cn`) and `components/ui/` for primitives

### shadcn-style layout (this repo)

This project is **not** initialized with `npx shadcn@latest init`, but it follows the same conventions so you can add more shadcn components later:

| Piece | Path |
|--------|------|
| `cn()` utility | `lib/utils.ts` |
| UI primitives | `components/ui/` |

**Why `components/ui` matters:** shadcn CLI and docs assume primitives live under `components/ui`. Keeping that folder avoids broken imports when you paste components that use `@/components/ui/...`.

To fully adopt the CLI later: run `npx shadcn@latest init` in the project root and align `components.json` paths with your existing `@/*` alias (already set in `tsconfig.json`).

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit content

Everything lives in `data/site.ts`: navigation, hero copy, optional headshot path, projects, experience, demos, writing, contact, and hidden future `research` data.

**Headshot:** add `public/portrait.jpg` (or any filename) and set `person.photoSrc` to that path (e.g. `"/portrait.jpg"`).

## Routes

- `/` — Home
- `/projects` — All projects
- `/projects/[slug]` — Case study
- `/experience` — Minimal timeline
- `/demos` — Demo gallery
- `/writing` — Build logs
- `/writing/[slug]` — Writing detail
- `/contact` — Contact
- `/research` — Hidden from navbar for now (empty-state future page)

## Build

```bash
npm run lint
npm run build
```

## Deploy (Vercel)

Import the repo, use `npm install` / `npm run build`, output `.next`, deploy.
