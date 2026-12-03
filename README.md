# Shazia Farheen R M — Portfolio

Interactive personal portfolio: Full Stack Developer · Generative AI · SaaS.

## Structure

- `index.html` — the portfolio page (exported from Claude Design)
- `support.js` — runtime that renders the page in the browser
- `vendor/` — self-hosted React 18.3.1 UMD builds (no CDN dependency at runtime)
- `_ds/` — design-system stylesheet, bundle and fonts
- `assets/` — profile image and resume PDF

## Run locally

It is a static site, so any static file server works:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy on Vercel

Import the repository in Vercel, choose the **Other** framework preset, and leave
the build command and output directory empty. Vercel serves `index.html` from the
repository root.
