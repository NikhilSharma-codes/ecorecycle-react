# EcoRecycle — E-Waste Management Website (React)

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually http://localhost:5173).

## Project structure

```
src/
  App.jsx                 # page router — switches between the 4 pages
  main.jsx                # React entry point
  index.css               # all design tokens + styles (colors, type, layout)
  data/
    content.js             # all site copy/data — edit this to change text
  components/
    Nav.jsx                # top navigation bar
    Footer.jsx              # site footer
    SectionHead.jsx         # reusable "eyebrow + heading" block
    Card.jsx                 # reusable icon card (used on Home)
    TraceDivider.jsx         # animated circuit-trace SVG graphic
    PickupForm.jsx           # the pickup/drop-off request form + its logic
    DropLocations.jsx        # drop-off points list
  pages/
    HomePage.jsx
    AboutPage.jsx
    HowItWorksPage.jsx
    ContactPage.jsx
```

## Routing

Pages are wired up with `react-router-dom` in `App.js`:

| Page          | Route           |
|---------------|-----------------|
| Home          | `/`             |
| About         | `/about`        |
| How it Works  | `/how-it-works` |
| Contact       | `/contact`      |

`Nav.js` uses `NavLink` so the active route gets highlighted automatically. The
Home page's two CTA buttons use `Link` to jump to `/contact` and `/how-it-works`.

## Editing content

Almost all the site's text (stats, facts, process steps, device types, drop-off
locations) lives in `src/data/content.js`, so you can update copy without touching
any component markup.

## Build for deployment

```bash
npm run build
```

Outputs a static site to `dist/`, which you can host anywhere (Netlify, Vercel,
GitHub Pages, etc.).
