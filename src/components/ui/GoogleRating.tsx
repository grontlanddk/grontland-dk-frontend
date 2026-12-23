import { GOOGLE_REVIEWS } from "@/constants/reviews";
import { cn } from "@/util/cn";

/* Visual trust badge only. Do NOT add Review/AggregateRating JSON-LD for it:
   Google gives no rich results for self-serving reviews and may flag the markup. */
export function GoogleRating({ className = "" }: { className?: string }) {
  const { rating, count, url } = GOOGLE_REVIEWS;
  const score = rating.toFixed(1).replace(".", ",");
  const label = `${score} · ${count} ${count === 1 ? "anmeldelse" : "anmeldelser"} på Google`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} – vurderet ud af 5 stjerner. Åbner i et nyt vindue`}
      className={cn(
        "inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-pine transition-colors hover:border-leaf",
        className,
      )}
    >
      {/* Grey row with a yellow row clipped to the rating on top. */}
      <span aria-hidden className="relative inline-flex">
        <Stars className="text-line" />
        <span
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${(rating / 5) * 100}%` }}
        >
          <Stars className="text-[#fbbc04]" />
        </span>
      </span>
      <span>{label}</span>
    </a>
  );
}

function Stars({ className }: { className: string }) {
  return (
    <span className={cn("flex w-max", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0">
          <path d="M12 2l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.77l-6.18 3.24L7 14.13 2 9.26l6.91-1L12 2z" />
        </svg>
      ))}
    </span>
  );
}
