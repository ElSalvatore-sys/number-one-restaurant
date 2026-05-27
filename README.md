# Ana's Burger — Website

Single-page restaurant site for **Ana's Burger**, Heinrichstraße 44, 64283 Darmstadt.

Direction B — "Late-Night Poster". Pre-compiled React via Vite. Real Google Maps embed (no API key).

## Local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle into ./dist
npm run preview  # serve ./dist locally to verify
```

## Deploy

Push to GitHub, import into Vercel — framework preset **Vite** is auto-detected. No env vars needed.

## Stack

- React 18 + Vite 5
- All product photos pre-extracted under `public/img/`
- All web fonts pre-extracted under `public/fonts/`
- Google Maps via free `maps.google.com/?output=embed` (no API key)

## Project layout

```
.
├─ index.html
├─ public/
│  ├─ img/      — 20 product photos
│  └─ fonts/    — 22 woff2 files (Bodoni Moda, Inter, Inter Tight, Space Grotesk, JetBrains Mono)
├─ src/
│  ├─ main.jsx          — entry, mounts <DirectionB />
│  ├─ bootstrap.js      — sets window.__resources (id→path map)
│  ├─ shared.jsx        — BRAND tokens, PHOTOS, MENU, PRESS, LOCATION, <Photo>, <Icon>
│  ├─ direction-b.jsx   — the page (Nav, Hero, Menu, LocationHours w/ Google Maps, Footer)
│  └─ styles.css        — reset + @font-face rules
├─ package.json
└─ vite.config.js
```
