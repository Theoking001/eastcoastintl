"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { getStoryNav } from "@/lib/nav";

/**
 * Previous / Next along the presenting route, plus left/right arrow keys.
 * `keysOnly` binds the keys without drawing buttons (used on the cover).
 */
export default function StoryNav({ keysOnly = false, dark = false }: { keysOnly?: boolean; dark?: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const nav = getStoryNav(pathname);
  const prevHref = nav.prev?.href;
  const nextHref = nav.next?.href;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "ArrowRight" && nextHref) router.push(nextHref);
      if (e.key === "ArrowLeft" && prevHref) router.push(prevHref);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prevHref, nextHref, router]);

  if (keysOnly) return null;

  return (
    <nav aria-label="Story" className="mt-auto flex items-center justify-between pt-10">
      {nav.prev ? (
        <Link
          href={nav.prev.href}
          className={`rounded-full border px-6 py-3 text-[17px] transition-colors ${
            dark ? "border-white/35 text-paper hover:bg-white/10" : "border-line-strong bg-paper text-ink hover:bg-off"
          }`}
        >
          ←&nbsp; {nav.prev.label}
        </Link>
      ) : (
        <span />
      )}
      {nav.next && (
        <Link
          href={nav.next.href}
          className={`rounded-full px-6 py-3 text-[17px] transition-colors ${
            dark ? "bg-paper text-ink hover:bg-off" : "bg-ink text-paper hover:bg-[#0a2438]"
          }`}
        >
          {nav.next.label} &nbsp;→
        </Link>
      )}
    </nav>
  );
}
