# Mikhail Pritsker — Personal Portfolio

Personal portfolio website of **Mikhail Pritsker**, Vice President of Asset Management:
25+ years in real estate, $1B+ in transactions, NOI optimization, institutional-grade investor
relations, and AI-assisted underwriting and asset management.

## Live site

**https://mdpritsker.com** (`www.mdpritsker.com` redirects to it)

Also available at `mikhail-pritsker-portfolio.vercel.app`. Hosted on Vercel (project
`mikhail-pritsker-portfolio`, team *MIkhail Pritsker's projects*). DNS is managed at GoDaddy:

| Record | Name | Value |
| ------ | ---- | ----- |
| A      | @    | 216.198.79.1, 64.29.17.1 |
| CNAME  | www  | 78ebcdc5673733a7.vercel-dns-017.com |

Pushes to `main` in `mdzemtsov/mikhail-pritsker-portfolio` deploy to production automatically.

## Tech stack

- React 19 + TypeScript
- Tailwind CSS 4
- Vite 7 (client lives in `client/`, build output goes to `dist/public`)
- `server/index.ts` — a tiny Express static server used only for local production previews
- UI kit based on shadcn/ui (Radix primitives, `client/src/components/ui/`)

## Project structure

```
client/
  index.html            # HTML shell
  public/images/        # Photography and backgrounds (WebP)
  src/
    pages/Home.tsx      # All page content (hero, about, experience, expertise, contact)
    components/ui/      # Reusable UI primitives
    index.css           # Design tokens and global styles
server/index.ts         # Static file server (local production preview)
```

All copy, experience entries, metrics and contact details live in `client/src/pages/Home.tsx`.

## Local development

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm check        # TypeScript check
pnpm build        # production build -> dist/public
pnpm start        # serve the production build with the Express server
```

## Deployment

The site is a static build. Vercel project settings:

| Setting          | Value                  |
| ---------------- | ---------------------- |
| Framework        | Vite                   |
| Build command    | `pnpm build`           |
| Output directory | `dist/public`          |
| Node.js          | 24.x                   |

Note: the Vite build also emits `dist/index.js` (the bundled Express server). Vercel must serve
`dist/public`, not `dist`, otherwise the home page returns that server bundle instead of the site.

The Manus preview runtime plugin (`vite-plugin-manus-runtime`) is only applied when building
outside Vercel, so the Vercel `index.html` stays under 1 KB instead of inlining ~360 KB of runtime.

## Performance

- All images are WebP (total under 700 KB, down from ~21 MB of PNG/JPG originals)
- Below-the-fold images are lazy-loaded; the hero photo is marked `fetchPriority="high"`
- Production JS bundle: ~359 KB raw / ~109 KB gzipped

## Contact

- Phone: +1 786 828 9533
- Email: mdpritsker@gmail.com
- LinkedIn: [mikhailpritsker](https://www.linkedin.com/in/mikhailpritsker)
