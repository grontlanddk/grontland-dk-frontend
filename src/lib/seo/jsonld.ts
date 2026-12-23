/**
 * JSON-LD builders. Contact facts come from the CMS siteSettings singleton
 * (single source; see lib/sanity/queries.ts).
 */
import { homeCopy } from "@/lib/i18n/copy";
import type { SiteSettings } from "@/lib/sanity/queries";
import { OG_IMAGE, SITE_URL } from "@/lib/seo/meta";

const BASE = SITE_URL;
/** Square G mark in /public so JSON-LD URLs stay stable (app/apple-icon is hashed). */
const LOGO = { url: "/logo.png", width: 180, height: 180 } as const;

/** Fallback NAP + geo (not in CMS siteSettings). */
const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Oberst Kochs Allé 21",
  postalCode: "2770",
  addressLocality: "Kastrup",
  addressRegion: "Hovedstaden",
  addressCountry: "DK",
} as const;

// Coordinates from the Google Business Profile listing.
const GEO = { "@type": "GeoCoordinates", latitude: 55.632921, longitude: 12.6482361 } as const;

// Google Business Profile (links the site <-> the GBP listing).
const SAME_AS: string[] = ["https://maps.google.com/?cid=11745197987800095230"];

export type ReviewInput = {
  author: string;
  rating: number;
  text?: string;
  date?: string;
};

export const review = (r: ReviewInput) => ({
  "@type": "Review",
  author: { "@type": "Person", name: r.author },
  reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5, worstRating: 1 },
  ...(r.text ? { reviewBody: r.text } : {}),
  ...(r.date ? { datePublished: r.date } : {}),
});

/** Returns null unless real reviews exist — never emits a fake rating. */
export const aggregateRating = (reviews?: readonly ReviewInput[] | null) => {
  if (!reviews || reviews.length === 0) return null;
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return {
    "@type": "AggregateRating",
    ratingValue: Math.round(avg * 10) / 10,
    reviewCount: reviews.length,
    bestRating: 5,
    worstRating: 1,
  };
};

const logoObject = () => ({
  "@type": "ImageObject",
  url: `${BASE}${LOGO.url}`,
  width: LOGO.width,
  height: LOGO.height,
});

export const localBusiness = (s: SiteSettings, reviews?: readonly ReviewInput[] | null) => {
  // NOTE: do NOT pass real reviews here. Google ignores (and can flag) a
  // business marking up its own reviews as AggregateRating/Review on its own
  // site. Show the Google rating as a visual badge instead (see GoogleRating).
  const rating = aggregateRating(reviews);
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "Grønt Land DK",
    url: BASE,
    telephone: s.phoneHref.replace("tel:", ""),
    email: s.email,
    vatID: `DK${s.cvr}`,
    address: ADDRESS,
    geo: GEO,
    sameAs: SAME_AS,
    areaServed: s.area,
    openingHours: "Mo-Fr 08:00-17:00",
    image: {
      "@type": "ImageObject",
      url: `${BASE}${OG_IMAGE.url}`,
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
    },
    logo: logoObject(),
    ...(rating && reviews ? { aggregateRating: rating, review: reviews.map(review) } : {}),
  };
};

export const organization = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Grønt Land DK",
  url: BASE,
  logo: logoObject(),
  sameAs: SAME_AS,
});

export const webSite = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Grønt Land DK",
  url: BASE,
});

/* Absolute URL (DA unprefixed). `locale` kept for call-site compatibility. */
const localeUrl = (_locale: string, path: string) =>
  `${BASE}${path === "/" ? "" : path}` || BASE;

export const servicePage = (p: {
  name: string;
  description: string;
  slug: string;
  locale: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: p.name,
  description: p.description,
  url: localeUrl(p.locale, `/ydelser/${p.slug}`),
  areaServed: "København og Storkøbenhavn",
  provider: { "@type": "HomeAndConstructionBusiness", name: "Grønt Land DK", url: BASE },
});

export const faqPage = (items: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});

/** Breadcrumb schema for a top-level nav section (and optionally a detail
    leaf below it) — names come from NAV_MENU, so every page gets a consistent
    Home → Section (→ Detail) trail with one call. */
export const navBreadcrumbs = (
  locale: string,
  path: string,
  leaf?: { name: string; path: string },
) => {
  const nav = homeCopy().NAV_MENU;
  const trail: { name: string; path: string }[] = [{ name: nav[0].label, path: "/" }];
  const section = nav.find((i) => i.href === path);
  if (section) trail.push({ name: section.label, path });
  if (leaf) trail.push(leaf);
  return breadcrumbs(trail, locale);
};

export const breadcrumbs = (
  trail: readonly { name: string; path: string }[],
  locale: string,
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: localeUrl(locale, t.path),
  })),
});
