# Price catalog — Sanity schemas (drop-in for the Studio)

These two document types make the GRØNT LAND price list editable in Sanity and
turn it into the **single source of truth** for prices/services across the whole
site (calculator, service pages, future SEO pages). The client edits a price in
one place → it updates everywhere.

- `serviceCategory.ts` — top-level groups (Havearbejde, Belægningsarbejde, …).
- `servicePrice.ts` — one priced position (title, unit, price, ekskl., tillæg…).

## Install in the Studio (separate repo)

1. Copy both files into the Studio's `schemas/` folder.
2. Register them in the schema types array, e.g.:
   ```ts
   import serviceCategory from "./serviceCategory";
   import servicePrice from "./servicePrice";
   export const schemaTypes = [/* …existing… */, serviceCategory, servicePrice];
   ```
3. Deploy the Studio.

## Seed the data

The exact starting data (all real DKK prices, 6 categories, ~43 positions) lives
in the frontend at `src/lib/catalog/data.ts`. It maps 1:1 to these schemas
(`slug`, `category` → category slug, `unit`, `priceDkk`, `descriptionDa`,
`ekskl`, `tillaeg`, `order`, `active`). Import it into a one-off
`@sanity/client` seed script (dev dataset first) to create the documents.

## How the frontend reads it

`src/lib/catalog/index.ts` → `getPriceCatalog()`:
- If `NEXT_PUBLIC_SANITY_PROJECT_ID` is set and catalog docs exist → reads Sanity
  via GROQ (through `sanityFetch`, shared `"sanity"` revalidate tag).
- Otherwise → falls back to the seed in `data.ts`.

So the calculator works today on the seed, and goes fully CMS-driven the moment
these schemas + seeded docs are live — **no frontend change needed.**
