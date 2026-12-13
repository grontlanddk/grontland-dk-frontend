import Link from "next/link";

export type Crumb = { name: string; href?: string };

/* Visible breadcrumb trail. Last item is the current page (no link). The
   BreadcrumbList JSON-LD is emitted separately by each page. */
export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  return (
    <nav aria-label="Brødkrumme" className="mx-auto w-full max-w-7xl px-6 pt-24 pb-2 text-sm text-pine/70">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.name}-${i}`} className="flex items-center gap-x-2">
              {last || !c.href ? (
                <span aria-current={last ? "page" : undefined} className="font-medium text-pine">
                  {c.name}
                </span>
              ) : (
                <Link href={c.href} className="hover:underline">
                  {c.name}
                </Link>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
