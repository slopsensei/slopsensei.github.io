# Slop Sensei website

The public site for Slop Sensei, served at https://slopsensei.shipronin.com (and https://slopsensei.github.io, which redirects there). Issues here are the support channel.

Built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`, every published release, and once a day.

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
- The download page and changelog read this repo's GitHub releases at build time (`src/lib/releases.ts`). If GitHub can't be reached, the fallback in `src/site.ts` is used.
- Old addresses keep working: `build.format: 'file'` writes `download.html`, `privacy.html`, `license.html` and `support.html`.
- `public/og.png` is rendered from `scripts/og.html` with headless Chrome at 1200×630.
