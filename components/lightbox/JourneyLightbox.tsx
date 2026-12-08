"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Close, Collapse, Expand } from "@/components/Icons";
import JourneyMap from "@/components/JourneyMap";
import JourneyRail from "@/components/JourneyRail";
import MomentView from "@/components/lightbox/MomentView";
import TimelineView from "@/components/lightbox/TimelineView";
import VideoView from "@/components/lightbox/VideoView";
import { getMoment, stageIndex } from "@/lib/journey";

type View = { type: "timeline" } | { type: "moment"; id: string } | { type: "video"; id: string };
const MAP_KEY = "eci-map-hidden";

/**
 * The delayed departures journey, opened as a lightbox over the Two journeys page.
 * Map (or collapsed rail) on the left; timeline, idea card or concept film on the right.
 */
export default function JourneyLightbox({ initialStage = 0, onClose }: { initialStage?: number; onClose: () => void }) {
  const [view, setView] = useState<View>({ type: "timeline" });
  const [stage, setStage] = useState(initialStage);
  const [scrollTo, setScrollTo] = useState<{ index: number; nonce: number } | null>(initialStage > 0 ? { index: initialStage, nonce: 0 } : null);
  const [mapHidden, setMapHidden] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [themeFilter, setThemeFilter] = useState<string | null>(null);
  const [stageFilter, setStageFilter] = useState("all");
  const dialog = useRef<HTMLDivElement>(null);
  const [mapWidth, setMapWidth] = useState(0);

  // remember hide/show; lock page scroll and pause story keys while open
  useEffect(() => {
    try {
      setMapHidden(window.localStorage.getItem(MAP_KEY) === "1");
    } catch {
      /* storage unavailable */
    }
    document.body.dataset.modal = "open";
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      delete document.body.dataset.modal;
      document.body.style.overflow = overflow;
    };
  }, []);

  // the full map's width follows the lightbox height (750 × 1080 artwork)
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setMapWidth(Math.round((el.clientHeight * 750) / 1080)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const toggleMap = (hidden: boolean) => {
    setMapHidden(hidden);
    try {
      window.localStorage.setItem(MAP_KEY, hidden ? "1" : "0");
    } catch {
      /* ignore */
    }
  };

  const selectStage = useCallback((i: number) => {
    setStage(i);
    setView({ type: "timeline" });
    setScrollTo({ index: i, nonce: Date.now() });
  }, []);

  const openMoment = useCallback((id: string) => {
    const m = getMoment(id);
    if (!m) return;
    setStage(Math.max(0, stageIndex(m.stage)));
    setView({ type: "moment", id });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (view.type === "video") setView({ type: "moment", id: view.id });
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, onClose]);

  const moment = view.type !== "timeline" ? getMoment(view.id) : undefined;
  const onVideo = view.type === "video";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70" onMouseDown={(e: { target: unknown; currentTarget: unknown }) => e.target === e.currentTarget && onClose()}>
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-label="Delayed departures journey"
        className={`relative flex overflow-hidden bg-paper text-ink shadow-[0_24px_64px_rgba(0,23,45,0.3)] transition-all duration-300 ${
          expanded ? "h-screen w-screen rounded-none" : "h-[95vh] w-[95vw] rounded-2xl"
        }`}
      >
        {/* map ↔ rail: the panel narrows while the illustration fades and the rail fades in */}
        <aside className="relative h-full shrink-0 overflow-hidden bg-ink transition-[width] duration-[400ms] ease-out" style={{ width: mapHidden ? 88 : mapWidth || 600 }} aria-label="Journey map">
          <div className={`absolute inset-y-0 left-0 transition-opacity duration-300 ${mapHidden ? "pointer-events-none opacity-0" : "opacity-100"}`}>
            <JourneyMap activeIndex={stage} onHide={() => toggleMap(true)} onSelectStage={selectStage} />
          </div>
          <div className={`absolute inset-y-0 left-0 transition-opacity duration-300 ${mapHidden ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <JourneyRail activeIndex={stage} onShow={() => toggleMap(false)} onSelect={selectStage} />
          </div>
        </aside>

        <main className="relative min-w-0 flex-1">
          {view.type === "timeline" && (
            <TimelineView
              scrollToStage={scrollTo}
              themeFilter={themeFilter}
              stageFilter={stageFilter}
              onThemeFilter={setThemeFilter}
              onStageFilter={setStageFilter}
              onOpenMoment={openMoment}
            />
          )}
          {view.type === "moment" && moment && (
            <MomentView moment={moment} onBack={() => setView({ type: "timeline" })} onOpenMoment={openMoment} onWatch={() => setView({ type: "video", id: moment.id })} />
          )}
        </main>

        {onVideo && moment && <VideoView moment={moment} onBack={() => setView({ type: "moment", id: moment.id })} />}

        <div className="absolute right-6 top-6 z-30 flex gap-3">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? "Exit full screen" : "Expand to full screen"}
            className={`flex h-11 w-11 items-center justify-center rounded-full border ${onVideo ? "border-white/40 bg-white/10 text-paper" : "border-line bg-paper text-ink"}`}
          >
            {expanded ? <Collapse /> : <Expand />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`flex h-11 w-11 items-center justify-center rounded-full border ${onVideo ? "border-white/40 bg-white/10 text-paper" : "border-line bg-paper text-ink"}`}
          >
            <Close />
          </button>
        </div>
      </div>
    </div>
  );
}
