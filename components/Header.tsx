"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import PaLogo from "@/components/PaLogo";
import { journey } from "@/lib/journey";
import { getSection, type Section } from "@/lib/nav";

const SEGMENTS: { label: Exclude<Section, null>; href: string }[] = [
  { label: "Overview", href: "/challenge" },
  { label: "Themes", href: "/themes" },
  { label: "Journeys", href: "/journeys" },
];

/** Title left, segmented control centred in the bar (independent of title and logo widths), logo right. */
export default function Header() {
  const active = getSection(usePathname());
  return (
    <header className="sticky top-0 z-20 flex h-24 shrink-0 items-center justify-between border-b border-line bg-paper px-8">
      <Link href="/" className="text-[28px] tracking-[-0.025em] text-ink">
        {journey.meta.title}
      </Link>
      <nav
        aria-label="Sections"
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 rounded-full border border-line bg-off p-1"
      >
        {SEGMENTS.map((s) => {
          const on = s.label === active;
          return (
            <Link
              key={s.label}
              href={s.href}
              aria-current={on ? "page" : undefined}
              className={`flex h-10 w-[132px] items-center justify-center rounded-full text-base transition-colors ${
                on ? "bg-ink text-paper" : "text-muted hover:text-ink"
              }`}
            >
              {s.label}
            </Link>
          );
        })}
      </nav>
      <PaLogo size={60} />
    </header>
  );
}
