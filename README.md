# Kitu Jaba — concept storefront

A demonstration storefront for a proposed Kenyan botanical beverage brand: a
scroll-scrubbed flavour journey, a small catalogue, a persisted cart, a demo
checkout and a WhatsApp order desk. Every product, price, contact detail and
payment method is explicitly labelled as a placeholder — nothing is for sale.

**Live site:** https://isaactheskipper.github.io/kitujaba/

## Stack

- React 19 + React Router 7
- Vite 8
- Motion (`motion/react`) for the reduced-motion-aware transitions
- Plain CSS with design tokens
- No backend: cart state lives in `localStorage`

## Local development

```bash
npm install
npm run dev      # http://127.0.0.1:5173/
```

Other scripts:

```bash
npm run lint     # oxlint
npm run build    # production build into dist/
npm test         # node --test tests/*.test.js
npm run preview  # preview the production build
```

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the app,
copies `index.html` to `404.html` so client-side routes survive a reload, and
publishes `dist/` to GitHub Pages.

The site is a GitHub Pages **project** site, so the production build uses
`base: '/kitujaba/'` (see `vite.config.js`) and the router runs with that
basename. Public-folder images are resolved through `src/utils/assetUrl.js` so
they keep working under the sub-path. Development still serves from `/`.

## Content status

The product photography and flavour names come from supplied Kitu Jaba
material. Prices, bundles, delivery, contact details and the WhatsApp number are
demonstration placeholders; see `src/data/siteConfig.js` and `AUDIT.md`.
