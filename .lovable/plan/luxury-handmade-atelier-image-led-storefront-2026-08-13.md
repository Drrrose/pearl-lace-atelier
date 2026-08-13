# Luxury Handmade Atelier — Image-Led Storefront

A premium, image-first e-commerce experience for handmade beaded accessories, bridal & wedding supplies, and luxury lingerie. Blush & ivory palette, Cormorant Garamond headings with Karla body text, pearl-inspired details, and generous full-bleed photography throughout.

## Visual identity

- Palette: ivory `#fbf6f4` base, blush `#f2e0dc` surfaces, rose-taupe `#d9b3ab` accents, deep mocha `#8c6a63` text/CTA. No greens, no bright saturated colors.
- Typography: Cormorant Garamond (display headings, wide letter-spacing) + Karla (body, small caps labels).
- Details: hairline rose borders, soft pearl-sheen gradients, subtle grain, slow fade/parallax reveals on scroll, generous whitespace, minimal chrome.
- Photography-first: every section is anchored by imagery — editorial hero, full-bleed campaign bands, category portals, craftsmanship close-ups, lookbook gallery, and lifestyle bridal imagery.

## Pages

1. **Home** — full-screen editorial hero, three category portals (Beaded Accessories / Bridal & Wedding / Lingerie) as tall image cards, "Made by hand" craft strip with macro shots, featured pieces grid, bridal campaign band, lookbook mosaic, journal teaser, newsletter.
2. **Collections** (one route per category) — hero image, image-dominant product grid with hover second-image swap, minimal filter/sort rail.
3. **Product detail** — large image gallery with thumbnails and zoom, variant selectors (size/color), materials & craft notes, add to cart, related pieces.
4. **Lookbook** — full-width editorial gallery, mixed aspect ratios, lightbox.
5. **Atelier / About** — brand story with alternating image-text bands, artisan portraits, materials.
6. **Bridal** — appointment/consultation feature page with imagery and enquiry form.
7. **Journal** — index + article pages, image-led cards.
8. **Cart** — slide-out drawer plus cart page, checkout handoff.

## Commerce

New Shopify development store, created and connected first. Products, variants, inventory, and checkout come from Shopify; the storefront renders the catalog and hands off to Shopify Checkout. Initial catalog seeded with representative pieces across the three categories so the site is populated from day one.

## Imagery

Generated brand-consistent editorial photography (hero, campaign bands, category portals, craft macros, lookbook set, product shots) in the blush/ivory palette with pearl and lace detail. Replaceable later with real product photography.

## Technical notes

- TanStack Start with file-based routes; each route gets its own `head()` metadata (title, description, og/twitter, og:image on leaf routes).
- Design tokens defined in `src/styles.css` (`@theme inline`, oklch values); no hardcoded color utilities. Fonts loaded via `<link>` in `src/routes__root.tsx` head.
- Shopify enabled via the Shopify integration, catalog read server-side; cart state client-side with checkout redirect.
- Images generated into `src/assets` and served as optimized assets; lazy loading below the fold, alt text on every image.

## Build order

1. Enable Shopify (new development store).
2. Design system + fonts + shared chrome (header, footer, cart drawer).
3. Generate the image set.
4. Home page, then collections + product detail.
5. Lookbook, Atelier, Bridal, Journal.
6. Cart/checkout handoff and SEO metadata pass.
