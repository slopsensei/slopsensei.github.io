# Slop Sensei website

The public site for Slop Sensei, served at https://slopsensei.shipronin.com (and https://slopsensei.github.io, which redirects there). Issues here are the support channel.

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. The site shows no Slop Sensei version: the store listings carry the version and release notes, so a release needs no site change.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

- Pages are in `src/pages`; the layout, header and footer in `src/layouts/Base.astro`; styles in `src/styles/global.css`.
- Store links and editor requirements are in `src/site.ts`.
- Old addresses keep working: `build.format: 'file'` writes `download.html`, `privacy.html`, `license.html` and `support.html`.
- `public/og.png` is rendered from `scripts/og.html` with headless Chrome at 1200×630.
