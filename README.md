# Jagannath B — Portfolio

Personal developer portfolio built with **React, Vite, Tailwind CSS, and Three.js**, featuring a light & airy 3D glassmorphic aesthetic paired with sleek dark contrast panels.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

This project includes `.github/workflows/deploy.yml` configured for GitHub Actions + GitHub Pages:

1. Create a public GitHub repository (for example, `jagannath-005.github.io` for your root user site, or any repository name — `vite.config.js` uses `base: './'` so relative assets work in both).
2. Push this project to the `main` branch.
3. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Every push to `main` automatically builds and deploys the site.
