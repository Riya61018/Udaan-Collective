# Udaan Collective

A responsive React + Vite community initiative website.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Pages

- `/` — Home
- `/about` — Our story
- `/campaigns` — Campaigns, volunteer interest form and FAQs

## Day 3 updates

- Added category filters for campaigns.
- Added an accessible FAQ accordion using native disclosure elements.
- Improved keyboard focus visibility and interaction feedback.
- Updated volunteer interest form to open an email draft with the submitted details (requires an email app; it does not store submissions on a server).
- Added social sharing and search metadata.
- Added Vercel rewrite configuration so direct visits and refreshes on React Router routes work.
- Preserved the existing Udaan Collective visual identity and green palette.

## Deployment

Import this repository into Vercel. Use Vite, `npm run build` as the build command, and `dist` as the output directory.
