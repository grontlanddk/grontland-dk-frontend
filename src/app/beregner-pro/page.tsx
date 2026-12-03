import { redirect } from "next/navigation";

/**
 * The "pro" design is now the canonical calculator at /beregner.
 * Keep this path working (old links, previews) by redirecting.
 */
export default function BeregnerProRedirect() {
  redirect("/beregner");
}
