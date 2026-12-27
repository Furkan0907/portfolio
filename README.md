# Portfolio

Personal website of Furkan Demirci, in English and Turkish.

![Home page](docs/screenshot.png)

## Built with

- [Astro](https://astro.build) and TypeScript, fully static output
- Plain CSS, light and dark theme, no UI library
- No cookies, no analytics

## Run it locally

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type check and production build into dist/
```

## Change the content

| What | Where |
|---|---|
| About, experience, skills, links | `src/data/site.ts` |
| Projects, architecture diagrams, order route | `src/data/projects.ts` |
| CV | `public/Furkan_Demirci_CV.pdf` (English), `public/Furkan_Demirci_CV_TR.pdf` (Turkish) |

Every text has an `en` and a `tr` version. If one is missing, `npm run build` fails.
A project with `details` gets its own page.

## Deployment

Live at [furkan-demirci.vercel.app](https://furkan-demirci.vercel.app). Vercel deploys every push to `main`.
If the address changes, update it in `astro.config.mjs` or set `SITE_URL` when building.
