# Abdelrahman Abass – Portfolio

Personal portfolio of Abdelrahman Abass, Full-Stack Engineer. Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion, with React Email + Resend for the contact form.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

- `RESEND_API_KEY` – Resend key for the contact form.
- `NEXT_PUBLIC_SITE_URL` – the public origin used for canonical URLs, the sitemap, robots and Open Graph metadata (for example `https://abdelrahman.dev`). On Vercel it falls back to `VERCEL_PROJECT_PRODUCTION_URL`; locally it falls back to `http://localhost:3000`.

## Scripts

- `npm run dev` – start the development server
- `npm run build` – production build
- `npm start` – serve the production build
- `npm run lint` – ESLint
- `npm run typecheck` – TypeScript
- `npm run og` – regenerate the Open Graph images (also runs automatically before `dev` and `build`)

## Where content lives

Content is kept out of components:

- `content/site.ts` – profile, links, hero, About and footer copy
- `content/experience.ts` – work, leadership and education timeline
- `content/skills.ts` – skill groups
- `content/projects/<slug>.json` – one file per project
- `public/projects/<slug>/` – project images
- `content/medium-fallback.json` – metadata-only Medium posts shown when the feed is unavailable
- `content/blog-overrides.json` – optional pinned posts for the Blog section

## Adding a project

1. Create a folder for the images: `public/projects/<slug>/` and add at least a cover image. Add more screenshots if you have them.
2. Add `content/projects/<slug>.json`:

```json
{
  "slug": "<slug>",
  "title": "Project title",
  "summary": "One or two sentences for cards and metadata.",
  "role": "Full-Stack Developer",
  "year": "2025",
  "status": "Live",
  "stack": ["Next.js", "PostgreSQL"],
  "tags": ["Full-Stack", "AI"],
  "featured": false,
  "order": 10,
  "cover": { "src": "/projects/<slug>/cover.png", "alt": "Describe the image" },
  "coverFit": "cover",
  "screenshots": [
    { "src": "/projects/<slug>/screen-1.png", "alt": "Describe the image" }
  ],
  "links": { "live": "https://example.com", "github": "https://github.com/..." },
  "note": "Optional callout, e.g. for a private system.",
  "description": "Optional longer overview.",
  "problem": "Optional problem statement.",
  "result": "Optional outcome.",
  "features": ["Optional feature list."],
  "contributions": ["Optional contribution bullets."]
}
```

`status` is one of `Live`, `Pilot`, `Private` or `In development` and shows as a badge on cards and detail pages. `coverFit` can be `contain` for logo-style covers. `features` and `contributions` render as extra sections on the detail page.

That's it. The home page (featured card or "More projects" grid), tag filters, the `/projects/<slug>` detail page, its metadata and its Open Graph image are all generated from that file. No component changes are needed.

The Open Graph image is rendered from the same JSON by `scripts/generate-og.mjs` into `public/og/projects/<slug>.png` (Noto Sans is embedded, so it looks the same everywhere). `npm run dev` and `npm run build` regenerate it automatically; you can also run `npm run og`.

`featured: true` gives the project a large card; `order` controls the position.

## Blog

The home page and `/blog` read the Medium RSS feed (`https://medium.com/feed/@abdelruhman.abas`) in `lib/medium.ts`. Only metadata is displayed (title, cover, excerpt, date, read time, tags); full articles stay on Medium. The feed is cached for an hour.

- If Medium cannot be reached, `content/medium-fallback.json` is shown instead.
- To pin posts first, add their Medium URL (or exact title) to `pinned` in `content/blog-overrides.json`, in the order you want them to appear.
