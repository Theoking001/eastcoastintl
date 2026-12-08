"use client";

import { Person } from "@/components/Icons";
import MapToggle from "@/components/MapToggle";
import { stages } from "@/lib/journey";

/**
 * Collapsed map: the map's own label column at 88px. Stops sit at the same heights as the
 * stage labels on the full map, so switching between the two only moves things sideways.
 */
const TOP = stages.map((s) => (s.labelY / 1080) * 100);
const MOVE = "600ms var(--ease-standard)";

export default function JourneyRail({ activeIndex, onShow, onSelect }: { activeIndex: number; onShow: () => void; onSelect?: (i: number) => void }) {
  const current = Math.max(activeIndex, 0);
  return (
    <div className="relative h-full w-[88px] shrink-0 bg-ink">
      <MapToggle state="show" onClick={onShow} className="left-1/2 -translate-x-1/2" />
      {/* line segments: from one stage's name down to the next stage's badge, with 12px breaks */}
      {stages.slice(0, -1).map((s, k) => {
        const reached = k + 1 <= current;
        return (
          <span
            key={`seg-${s.id}`}
            aria-hidden
            className={`absolute left-1/2 -translate-x-1/2 ${reached ? "w-[3px] bg-aqua" : "w-0.5 bg-white/15"}`}
            style={{ top: `calc(${TOP[k + 1]}% + 41px)`, height: `calc(${TOP[k] - TOP[k + 1]}% - 67px)`, transition: `background-color ${MOVE}` }}
          />
        );
      })}
      {stages.map((s, i) => {
        const reached = i <= current;
        const on = i === current;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelect?.(i)}
            aria-label={`Show ${s.name}`}
            aria-current={on ? "step" : undefined}
            className="absolute left-0 flex w-[88px] -translate-y-[14px] flex-col items-center gap-[3px]"
            style={{ top: `${TOP[i]}%` }}
          >
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${reached ? "bg-aqua text-ink" : "border border-white/35 text-white/60"}`}>{s.number}</span>
            <span className={`w-20 text-center text-[9.5px] leading-[1.1] ${on ? "text-white" : "text-white/50"}`}>{s.name}</span>
          </button>
        );
      })}
      <div aria-hidden className="pointer-events-none absolute left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-5" style={{ top: `${TOP[current]}%`, transition: `top ${MOVE}` }}>
        <span className="absolute inset-0 rounded-full bg-red/30" />
        <span className="absolute left-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border-[2.5px] border-white bg-red">
          <Person />
        </span>
      </div>
    </div>
  );
}
