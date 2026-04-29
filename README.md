# Grounded Intelligence Systems Portfolio

Polished, data-driven Next.js portfolio foundation for a Computer Engineering student building AI systems across climate/energy, healthcare, physical-world verification, and creative ML.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React
- Framer Motion (optional, installed)

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit Content

All editable portfolio content lives in:

- `data/site.ts`

This file defines types and content for:

- navigation
- projects + project case studies
- research items
- experience timeline
- demo videos
- writing posts
- contact links

## Routes

- `/` Landing page overview
- `/projects` All projects
- `/projects/[slug]` Individual project case study
- `/research` Technical reports / research notes
- `/experience` Timeline and roles
- `/demos` Demo gallery
- `/writing` Build logs / posts
- `/writing/[slug]` Individual writing page
- `/contact` Contact page

## Build Checks

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Push repository to GitHub.
2. Import project in Vercel.
3. Use default settings:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Output directory: `.next`
4. Deploy.

Any new push to the connected branch triggers a new deployment.
