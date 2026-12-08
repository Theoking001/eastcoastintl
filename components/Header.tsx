"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import PaLogo from "@/components/PaLogo";
import { journey } from "@/lib/journey";
import { getSection, type Section } from "@/lib/nav";

const SECTIONS: { label: Exclude<Section, null>; href: string }[] = [
  { label: "Overview", href: "/challenge" },
  { label: "Journeys", href: "/journeys" },
  { label: "Themes", href: "/themes" },
  { label: "Opportunities", href: "/opportunities" },
];

export default function Header() {
  const active = getSection(usePathname());
  return (
    <header className="sticky top-0 z-20 flex h-24 shrink-0 items-center justify-between border-b border-line bg-paper px-8">
      <Link href="/" className="text-[28px] tracking-[-0.025em] text-ink">
        {journey.meta.title}
      </Link>
      <nav aria-label="Sections" className="flex items-center gap-1.5">
        {SECTIONS.map((s) => {
          const on = s.label === active;
          return (
            <Link
              key={s.label}
              href={s.href}
              aria-current={on ? "page" : undefined}
              className={`rounded-full px-[18px] py-[9px] text-base transition-colors ${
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
