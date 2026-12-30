# Lunga Nhlakanipho Ntshingila

Source for my portfolio at **https://lunga-ntshingila-portfolio.netlify.app**.

It includes the case study for the
[Osizweni Soccer Tournament (OST) web app](https://lunga-ntshingila-portfolio.netlify.app/project/ost),
which I built as its sole developer ([live site](https://ost-lws.netlify.app)), and
[Lungas Web Lab](https://lunga-ntshingila-portfolio.netlify.app/studio), my freelance studio.

![Lunga Nhlakanipho Ntshingila, full-stack developer](./public/og-image.png)

## What's in it

- **Portfolio:** home, work, case studies for OST, DOJCD Connect and the Indigent Register, about,
  a printable résumé and contact.
- **Studio** (`/studio`): prices in rand, recent builds, how a project runs and an estimate builder.
- Light and dark themes, and layouts from 320px phones to wide desktops.
- Animation with one pause switch in the header, off automatically for people who ask for reduced
  motion.

## Stack

React 18, React Router 6 and Vite 5. Styling is plain CSS with colour tokens, icons are
[Lucide](https://lucide.dev) plus brand marks from [react-icons](https://react-icons.github.io/react-icons/),
and the fonts (Archivo and Bricolage Grotesque) are self-hosted.
Tests use Vitest and Testing Library.

## Run it

```bash
npm ci
npm run dev       # http://localhost:5173
npm test
npm run build     # prerendered site in ./build
npm run preview   # serve ./build on http://localhost:4173
npm run brand     # re-render the share images and icons (needs Chrome)
```

## Layout

```
src/
  site/         identity and per-page titles, descriptions and structured data
  data/         projects, OST facts, experience and education
  pages/        portfolio pages
  components/   shared pieces
  studio/       Lungas Web Lab: its own layout, pages, prices and stylesheet
  styles/       colour tokens and portfolio stylesheets
scripts/
  prerender.mjs         one HTML file per page, plus 404.html and sitemap.xml
  contrast-audit.mjs    WCAG AA contrast check against a running build
```

To add a page, add its route in `src/App.jsx` and its title and description in
`src/site/routes.js`. The sitemap follows from that list.

## Search

`npm run build` renders every page to static HTML, so its text, title, description, canonical
link and structured data are there without JavaScript. Canonical links point at the Netlify
address. If the domain changes, update `SITE_URL` in `src/site/profile.js`, `public/robots.txt`
and the development values in `index.html`.

## Deployment

- **Netlify** (main address): builds with `netlify.toml`.
- **GitHub Pages:** `.github/workflows/static.yml` builds with `VITE_BASE_PATH=/my-portfolio/`
  on every push to `main`.

`.github/workflows/ci.yml` runs the tests and a build on pushes and pull requests to `main`.
