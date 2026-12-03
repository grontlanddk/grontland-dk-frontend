import { createClient } from "next-sanity";

// Placeholder project id keeps `createClient` from throwing at module-eval
// time when the CMS env is not configured (e.g. local dev without Sanity).
// Every reader guards on the real NEXT_PUBLIC_SANITY_PROJECT_ID before it
// fetches (see getSiteSettings / getPriceCatalog), so no request is ever made
// against this placeholder. In production the env is set, so this never applies.
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "placeholder";

export const client = createClient({
  projectId,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-08-15",
  // Pages are statically generated; fresh data at build/revalidate beats CDN staleness.
  useCdn: false,
});
