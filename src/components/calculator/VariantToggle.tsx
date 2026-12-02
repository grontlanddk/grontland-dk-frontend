import Link from "next/link";

import { cn } from "@/util/cn";

/** Small segmented switch between the two calculator designs. */
export function VariantToggle({ current }: { current: "classic" | "pro" }) {
  const base =
    "inline-flex h-9 items-center rounded-full px-4 text-[13px] font-semibold transition-colors";
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-line bg-white p-1">
      <Link
        href="/beregner-pro"
        className={cn(base, current === "pro" ? "bg-pine text-white" : "text-pine/60 xl:hover:text-pine")}
      >
        ✨ Nyt design
      </Link>
      <Link
        href="/beregner"
        className={cn(base, current === "classic" ? "bg-pine text-white" : "text-pine/60 xl:hover:text-pine")}
      >
        Klassisk
      </Link>
    </div>
  );
}
