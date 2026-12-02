import Link from "next/link";

import { getPageBreadcrumbs, type PageSeoKey } from "@/constants/seo";

export function PageBreadcrumbs({ page }: { page: PageSeoKey }) {
  const items = getPageBreadcrumbs(page);
  if (items.length === 0) return null;

  return (
    <nav aria-label="Ruta de navegación" className="text-muted-foreground text-sm">
      <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        {items.map(({ label, path }, index) => (
          <li key={path} className="flex items-baseline gap-x-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {index === items.length - 1 ? (
              <span aria-current="page">{label}</span>
            ) : (
              <Link href={path} className="underline underline-offset-4">
                {label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
