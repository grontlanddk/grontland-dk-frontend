/**
 * Price catalog — SINGLE SOURCE OF TRUTH for prices/services site-wide.
 *
 * `getPriceCatalog()` is the only reader. It returns live Sanity data when a
 * Sanity project is wired AND catalog docs exist; otherwise it returns the
 * seeded price list (lib/catalog/data.ts). Calculator, service pages and future
 * SEO pages all call this one function, so a price edited in one place updates
 * everywhere. Reads go through `sanityFetch` → shared "sanity" cache tag, so a
 * publish webhook can revalidateTag("sanity") for instant updates (no short
 * ISR timers introduced here).
 */
import { sanityFetch } from "@/lib/sanity/fetch";

import { seedCatalog } from "./data";
import type { PriceCatalog, ServicePrice, ServiceUnit } from "./types";

export type { PriceCatalog, ServiceCategory, ServicePrice, ServiceUnit } from "./types";
export { seedCatalog } from "./data";

const CATALOG_QUERY = `{
  "categories": *[_type == "serviceCategory"] | order(order asc){
    "slug": slug.current, titleDa, titleRu, blurbDa, order
  },
  "prices": *[_type == "servicePrice" && active == true] | order(order asc){
    "slug": slug.current,
    "category": category->slug.current,
    group, titleDa, titleRu, unit, priceDkk, descriptionDa, ekskl, tillaeg, order, active
  }
}`;

function sanityConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim());
}

/**
 * Resolve the catalog. Falls back to the seed when Sanity is not wired or the
 * catalog docs are not published yet — so the calculator always has data and
 * the client's live dataset is never required during the prototype.
 */
export async function getPriceCatalog(): Promise<PriceCatalog> {
  if (!sanityConfigured()) return seedCatalog;
  try {
    const data = await sanityFetch<PriceCatalog>(CATALOG_QUERY);
    if (data?.categories?.length && data?.prices?.length) {
      return {
        categories: data.categories,
        prices: data.prices.filter((p) => p.active !== false),
      };
    }
  } catch {
    // Studio has no catalog schema yet, or network issue — use the seed.
  }
  return seedCatalog;
}

// --------------------------------------------------------------------------
// Presentation helpers (shared by every catalog consumer)
// --------------------------------------------------------------------------

/** Danish unit suffix shown next to a price. */
export const UNIT_LABEL: Record<ServiceUnit, string> = {
  m2: "m²",
  lbm: "lbm.",
  stk: "stk.",
  time: "time",
};

/** Danish "per unit" phrasing for the summary lines. */
export const UNIT_PER_LABEL: Record<ServiceUnit, string> = {
  m2: "m²",
  lbm: "lbm.",
  stk: "stk.",
  time: "timer",
};

const dkk = new Intl.NumberFormat("da-DK", { maximumFractionDigits: 0 });

/** Format a DKK amount the Danish way: "2.550 kr". */
export function formatDkk(amount: number): string {
  return `${dkk.format(Math.round(amount))} kr`;
}

/** Group a category's prices by their optional sub-group, preserving order. */
export function groupPrices(prices: ServicePrice[]): { group: string | null; items: ServicePrice[] }[] {
  const out: { group: string | null; items: ServicePrice[] }[] = [];
  for (const p of prices) {
    const key = p.group ?? null;
    const last = out[out.length - 1];
    if (last && last.group === key) last.items.push(p);
    else out.push({ group: key, items: [p] });
  }
  return out;
}
