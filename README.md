# Tech Dealz

Next.js / React / Three.js website for Tech Dealz, Wapda Town, Lahore. The site exports static HTML and keeps the existing business details, repair information, WhatsApp number and map destination.

## Develop

```sh
npm ci
npm run dev
```

## Validate and build

```sh
npm run lint
npx tsc --noEmit
npm run build
```

The static deployment is written to `out/`. No server, database or environment secrets are required.


## Design and laptop explorer

- `app/hero.tsx`: editorial hero with an assembled laptop.
- `app/laptop-model.ts`: original procedural laptop geometry, materials, display artwork and layer poses. One consistent footprint for the display, keyboard deck, motherboard, battery and shell. No downloaded model assets are loaded by the new scene.
- `app/laptop-3d.tsx`: lazy-loaded Three.js renderer, projected accessible hotspots, on-demand rendering, viewport/visibility suspension and resource cleanup.
- `app/laptop-diagram.tsx`: reversible scroll sequence, layer controls, repair selection and responsive static modes.
- `app/laptop-parts.ts`: existing repair descriptions and contact destination.
- `app/globals.css`: shared design tokens, editorial layouts, responsive behavior and CSS fallback illustration.

The model is an illustrative generic laptop, not a component guide for a particular device. The ten repair choices remain available; five main-layer hotspots keep the 3D view legible. Reduced-motion settings and short viewports use a fully separated static view. WebGL failure shows a CSS illustration and removes the long scroll section. Without JavaScript, business content and native repair disclosures remain readable.

Legacy images and GLB assets remain in `public/` for reference; the new model does not fetch them. Existing third-party assets have not been relicensed.

See [design review and validation](docs/design-review.md) for screenshots and verification notes.
