# AIMS & Associates website

React, Vite, React Router DOM and Tailwind CSS 4 single page application.

## Run locally

```sh
npm install
npm run dev
```

`vercel.json` rewrites direct route requests to the app entry point. Use the equivalent SPA fallback on other static hosts.

## Contact

The contact page uses direct email links; no contact form or backend is configured. The displayed US number and location are placeholders that should be replaced with approved company details.

## Brand assets and photography

`src/assets/word.png` is used as the navbar and footer wordmark, with the transparent background preserved. `src/assets/icon.png` is used as the browser favicon. Public copies are in `public/images/` so the browser can load them directly.

Images are currently referenced from curated Unsplash photo URLs in `src/components/UI.jsx`. They are replaceable; local, optimized generated assets should be added under `public/images/` when the image generation tool is available.

## Company details to confirm

- Replace the dummy US phone number and United States location placeholder with approved company contact details.
- Add a real form delivery service if server-side submission is needed.

## SEO

`react-helmet-async` sets page-specific browser titles, descriptions, canonical URLs, Open Graph and Twitter card tags, and ProfessionalService JSON-LD. The supplied hero screenshot is `public/images/og-preview.png`. OG image and canonical URLs use the current site origin; deploy the app at its final public URL for share previews to resolve there. `public/robots.txt` permits crawl access. External backlink and directory work is outside this codebase.
"# Aims-new-york" 
