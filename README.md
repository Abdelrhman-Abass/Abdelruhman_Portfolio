# Abdelrahman Abass – Portfolio

Personal portfolio of Abdelrahman Abass, Full-Stack Engineer. Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion, with React Email + Resend for the contact form.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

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
  "stack": ["Next.js", "PostgreSQL"],
  "tags": ["Full-Stack", "AI"],
  "featured": false,
  "order": 10,
  "cover": { "src": "/projects/<slug>/cover.png", "alt": "Describe the image" },
  "screenshots": [
    { "src": "/projects/<slug>/screen-1.png", "alt": "Describe the image" }
  ],
  "links": { "live": "https://example.com", "github": "https://github.com/..." },
  "description": "Optional longer overview.",
  "problem": "Optional problem statement.",
  "result": "Optional outcome."
}
```

That's it. The home page (featured card or "More projects" grid), tag filters, the `/projects/<slug>` detail page, its metadata and its Open Graph image are all generated from that file. No component changes are needed.

The Open Graph image is rendered from the same JSON by `scripts/generate-og.mjs` into `public/og/projects/<slug>.png` (Noto Sans is embedded, so it looks the same everywhere). `npm run dev` and `npm run build` regenerate it automatically; you can also run `npm run og`.

`featured: true` gives the project a large card; `order` controls the position.
