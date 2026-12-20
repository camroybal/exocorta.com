# Exocorta.com

Informational site for **Exocorta**, an American independent AI research lab working on next-generation post-tensor models, physics-first bio-model replication, and ultra-compact designs. Static [Astro](https://astro.build) site — monochrome black-on-white retro cyber terminal aesthetic.

## Run it

```sh
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # static production build → dist/
npm run preview   # serve the production build
npm run check     # Astro + TypeScript diagnostics
```

Deploy `dist/` to any static host. `site` in `astro.config.mjs` is set to `https://exocorta.com` (canonical URLs, Open Graph URLs, sitemap).

## Structure

| Route | File | Notes |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Hero + manifold schematic + spec strip, thesis + paradigm comparison matrix, 2×2 domain schematics, operating posture ledger |
| `/404` | `src/pages/404.astro` | Static `dist/404.html` |

| Component | Role |
| --- | --- |
| `src/layouts/BaseLayout.astro` | HTML shell, meta/OG/Twitter tags, font preloads, JSON-LD (`ResearchOrganization`, US provenance), closed chamfered viewport frame |
| `src/components/Header.astro` | Sticky masthead: reticle mark + skewed Audiowide wordmark, `US` tag, anchor nav (`#thesis`, `#domains`, `#posture`), active-research status pill, hatched hairline rail |
| `src/components/Footer.astro` | Lab descriptor, index links, status summary, `TickScale`, framed display wordmark |
| `src/components/PlateHeader.astro` | Inverted section index plate, uppercase label, hairline, diagonal hatch bar, reference tag |
| `src/components/TickScale.astro` | Precision horizontal ruler divider with major/minor ticks |
| `src/components/HeroManifold.astro` | Procedural 3D wireframe cube lattice + polar reticle + coupled wave strip |
| `src/components/DomainSchematic.astro` | Bespoke 1px SVG schematics for the four research domains |
| `src/components/Mark.astro` | Corner-bracket reticle emblem with center ring |

## Notes

- **Palette:** Strict black-on-white monochrome terminal (`#f5f5f1` paper ground, `#111110` / `#000000` ink, `#585852` muted metadata). No client-side theme toggle.
- **Type:** Self-hosted Latin WOFF2 files in `public/fonts/` — upright `Audiowide` 400 (styled with engineered `skewX(-10deg)` instead of faux oblique) and `IBM Plex Mono` 400/500/600.
- **No public email:** Informational presence only; no contact addresses or forms are published.
- **Zero client JS:** Pure static HTML/CSS/SVG. Subtle ambient motion respects `prefers-reduced-motion`.
