import Link from "next/link";

import { cn } from "@/util/cn";

/**
 * Brand logo — GL monogram mark (leaf tucked into the G) + "Grønt Land DK"
 * wordmark. The mark's G follows the current text colour (pine / white); the
 * L stroke is always leaf-green.
 */
export function Logo({
  className = "",
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "onDark";
}) {
  const brand = variant === "onDark" ? "text-white" : "text-pine";
  return (
    <Link
      href="/"
      aria-label="Grønt Land DK — forside"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={cn("h-8 w-8 shrink-0", brand)}
        fill="none"
      >
        <path
          d="M44 22 A17 17 0 1 0 44 42 L44 34 L34 34"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M46 19 V45 H58"
          stroke="#7ab547"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-[18px] font-extrabold leading-[28px] tracking-[-0.025em]">
        <span className={brand}>Grønt Land </span>
        <span className="text-leaf">DK</span>
      </span>
    </Link>
  );
}
