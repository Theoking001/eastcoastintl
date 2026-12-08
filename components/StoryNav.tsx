"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "@/components/Icons";
import { getStoryNav } from "@/lib/nav";

/** Previous / Next along the presenting route, plus left/right arrow keys (paused while a dialog is open). */
export default function StoryNav({ keysOnly = false }: { keysOnly?: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const nav = getStoryNav(pathname);
  const prevHref = nav.prev?.href;
  const nextHref = nav.next?.href;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.body.dataset.modal === "open") return;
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
        <Link href={nav.prev.href} className="inline-flex h-12 items-center gap-2.5 rounded-full border border-line-strong bg-paper pl-5 pr-6 text-[17px] text-ink hover:bg-off">
          <ArrowLeft /> {nav.prev.label}
        </Link>
      ) : (
        <span />
      )}
      {nav.next && (
        <Link href={nav.next.href} className="inline-flex h-12 items-center gap-2.5 rounded-full bg-ink pl-6 pr-5 text-[17px] text-paper hover:bg-[#0a2438]">
          {nav.next.label} <ArrowRight />
        </Link>
      )}
    </nav>
  );
}
