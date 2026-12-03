/**
 * Site-wide price catalog — the single source of truth for every price and
 * service across the whole site (calculator, service pages, future SEO pages).
 *
 * The shape mirrors the Sanity schemas in /sanity-schemas (serviceCategory +
 * servicePrice) 1:1, so `getPriceCatalog()` can read either the seeded data
 * module or live Sanity without consumers changing. Edit a price in ONE place
 * → it updates everywhere.
 */

/** Billing unit for a position. Keep in sync with the Sanity `unit` enum. */
export type ServiceUnit = "m2" | "lbm" | "stk" | "time";

/** A single priced position in the catalog. */
export type ServicePrice = {
  /** Stable key (also the slug for a future SEO service-detail page). */
  slug: string;
  /** Category this position belongs to (category slug). */
  category: string;
  /** Optional sub-group label inside a category (e.g. "Dræn og vandafledning"). */
  group?: string;
  /** Danish title — shown on the public site, verbatim from the client. */
  titleDa: string;
  /** Russian title — internal/admin reference only (never rendered on the DA site). */
  titleRu?: string;
  /** Billing unit. */
  unit: ServiceUnit;
  /** Price in DKK per unit (or flat price when unit === "stk"). */
  priceDkk: number;
  /** Short Danish description / spec line shown under the title. */
  descriptionDa?: string;
  /** What is NOT included (ekskl.) — shown subtly + aggregated in the summary. */
  ekskl?: string;
  /** Mark optional add-on positions (tillæg) so the UI can badge them. */
  tillaeg?: boolean;
  /** Sort order within the category. */
  order: number;
  /** Inactive positions are kept for history but hidden from the site. */
  active: boolean;
};

/** A service category — groups positions and drives the calculator tabs. */
export type ServiceCategory = {
  slug: string;
  titleDa: string;
  titleRu?: string;
  /** Short Danish intro shown under the category title in the calculator. */
  blurbDa?: string;
  order: number;
};

/** The resolved catalog handed to the calculator / pages. */
export type PriceCatalog = {
  categories: ServiceCategory[];
  prices: ServicePrice[];
};
