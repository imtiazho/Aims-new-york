# AIMS & Associates website

React, Vite, React Router DOM and Tailwind CSS 4 single page application.

## Run locally

```sh
npm install
npm run dev
```

`vercel.json` rewrites direct route requests to the app entry point. Use the equivalent SPA fallback on other static hosts.

## Contact form

There is no backend configured. The contact form uses native required and email validation, then prepares a `mailto:info@aimsasso.com` message in the visitor's email app. It does not claim that the message has been delivered. If the visitor has no email app configured, they can contact `info@aimsasso.com` directly.

## Brand assets and photography

`src/assets/word.png` is used as the navbar wordmark. `src/assets/icon.png` is used in the footer and as the browser favicon. Public copies are in `public/images/` so the browser can load them directly.

Images are currently referenced from curated Unsplash photo URLs in `src/components/UI.jsx`. They are replaceable; local, optimized generated assets should be added under `public/images/` when the image generation tool is available.

## Company details to confirm

- Replace `XXXXX` with the official phone number.
- Replace the Dhaka location placeholder with the approved office address.
- Add a real form delivery service if server-side submission is needed.
"# Aims-new-york" 
