# Graphical Parts Locator — reconstruction

A runnable reconstruction of the retired **Waters Graphical Parts Locator**. It preserves the original locate-by-schematic workflow:

1. Choose an instrument family and module.
2. Open the **Graphical Navigator View** and click a numbered assembly callout.
3. Review the **Available to Order View**, then open a part for details, compatibility, and indicative pricing.

The interface keeps the original pane names, breadcrumb pattern, and Primary/Related Window labels, with a modern Waters-inspired visual treatment.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

The app uses hash routing, so the built `dist/` folder works from a static host without rewrite rules.

## Included workflows

- Product hierarchy: category → family / system menu → module → assembly → part
- Interactive SVG schematics with numbered hotspots and interior/exterior/rear views
- Assembly subcomponents list and "available to order" parts list
- Catalogue search with instrument, component, and availability filters
- Part detail pages with specs, compatibility, documents, related parts, and assumptions
- Persistent parts list, quantity controls, and a simulated quote-request flow
- Sources & assumptions page documenting what was confirmed, inferred, and invented

## Interaction prototype

[`public/prototype/gpl-interaction-prototype.html`](public/prototype/gpl-interaction-prototype.html) is a standalone,
dependency-free prototype of the hierarchy + graphical locator interaction. Open it directly in a browser,
or visit `/prototype/gpl-interaction-prototype.html` on a built deployment:
product tree, Interior/Exterior/Rear views, numbered hotspots, in-instrument search, part drill-down,
and a design-annotation drawer explaining each interaction decision.

## Data and assumptions

- All catalogue data lives in [`src/data/catalog.ts`](src/data/catalog.ts).
- Parts sourced from public Waters catalogues and support articles use their published part numbers.
- Placeholder part numbers or inferred fits are marked **Assumed** in the UI.
- All prices, stock levels, and lead times are indicative demo values.
- Instrument and component illustrations are original SVG reconstructions, not Waters photography.

## Disclaimer

This is an independent demonstration project. It is not affiliated with, endorsed by, or supported by Waters Corporation. Waters, ACQUITY, Alliance, and related marks are trademarks of Waters Corporation. Verify all part numbers and compatibility with Waters or an authorized distributor before ordering.
