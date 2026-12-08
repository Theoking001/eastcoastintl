"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight } from "@/components/Icons";
import JourneyLightbox from "@/components/lightbox/JourneyLightbox";
import { stageIndex } from "@/lib/journey";

/**
 * "Explore the journey" button + the lightbox it opens. The open state lives in the URL
 * (?explore=1&stage=security) so the lightbox can be linked to directly, e.g. from a theme map.
 */
export default function ExploreJourney() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const open = params.get("explore") === "1";
  const start = Math.max(0, stageIndex(params.get("stage") ?? ""));

  return (
    <>
      <button
        type="button"
        onClick={() => router.push(`${pathname}?explore=1`, { scroll: false })}
        className="mt-auto inline-flex h-12 items-center gap-2.5 self-start rounded-full bg-paper pl-7 pr-6 text-lg text-ink hover:bg-off"
      >
        Explore the journey <ArrowRight />
      </button>
      {open && <JourneyLightbox initialStage={start} onClose={() => router.push(pathname, { scroll: false })} />}
    </>
  );
}
