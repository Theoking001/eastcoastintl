import Link from "next/link";
import { Fragment } from "react";

export type Crumb = { label: string; href?: string };

export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[15px]">
      {items.map((c, i) => (
        <Fragment key={`${c.label}-${i}`}>
          {i > 0 && <span className="text-line-strong">/</span>}
          {c.href ? (
            <Link href={c.href} className="text-muted underline underline-offset-2 hover:text-ink">
              {c.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-ink">
              {c.label}
            </span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
