# Kashish Jain, portfolio

A fast, single-page portfolio for a backend-focused full stack engineer.

- **Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS. No CMS, no runtime API calls.
- **Content:** everything lives in `data/content.ts`.
- **Sections:** hero with an illustrative request trace, highlights band, about plus "working on now", experience, featured and more projects, skills by area, education and recognition, contact.
- **Built in:** light and dark mode (follows the system, remembers a manual choice), skip link, keyboard focus styles, reduced-motion support, SEO metadata, Open Graph, JSON-LD `Person`, `sitemap.xml`, `robots.txt`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (Vercel picks this up as is)
npm run export   # fully static site in ./out for any static host
```
