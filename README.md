# creative-portfolio

Patrick Senter's creative portfolio — show posters, promo art, and design work.
Built with React + Vite, deployed to GitHub Pages.

Live: https://patricksenter.github.io/creative-portfolio/

## Develop

```bash
npm install
npm run dev      # http://localhost:5175
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Deploy

Pushing to `main` triggers the GitHub Actions workflow
(`.github/workflows/deploy.yml`), which builds the site and publishes it to
GitHub Pages. Set **Settings → Pages → Source** to **GitHub Actions** once.
