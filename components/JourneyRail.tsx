"use client";

import { useRouter } from "next/navigation";
import MapToggle from "@/components/MapToggle";
import { stages } from "@/lib/journey";

/** Collapsed map: a 96px rail with the five stops and the traveller. */
const TOP = [900, 740, 580, 420, 260].map((y) => (y / 1080) * 100);
const MOVE = "600ms var(--ease-standard)";

export default function JourneyRail({ activeIndex, onShow }: { activeIndex: number; onShow: () => void }) {
  const router = useRouter();
  const current = Math.max(activeIndex, 0);
  return (
    <div className="relative h-full w-24 shrink-0 bg-ink">
      <MapToggle state="show" onClick={onShow} />
      {/* track */}
      <div className="absolute left-[47px] w-0.5 bg-white/15" style={{ top: `${TOP[4]}%`, bottom: `${100 - TOP[0]}%` }} />
      <div
        className="absolute left-[46.5px] w-[3px] bg-aqua"
        style={{ top: `${TOP[current]}%`, bottom: `${100 - TOP[0]}%`, transition: `top ${MOVE}` }}
      />
      {stages.map((s, i) => {
        const reached = i <= current;
        const on = i === current;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => router.push(`/journey/${s.id}`)}
            aria-label={`Go to ${s.name}`}
            aria-current={on ? "step" : undefined}
            className="absolute left-0 flex w-24 -translate-y-[14px] flex-col items-center gap-1.5"
            style={{ top: `${TOP[i]}%` }}
          >
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                reached ? "bg-aqua text-ink" : "border border-white/35 text-white/60"
              }`}
            >
              {s.number}
            </span>
            <span className={`px-1 text-center text-[10px] leading-tight ${on ? "text-white" : "text-white/50"}`}>{s.name}</span>
          </button>
        );
      })}
      {/* traveller */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-[28px] h-10 w-10 -translate-y-5"
        style={{ top: `${TOP[current]}%`, transition: `top ${MOVE}` }}
      >
        <span className="absolute inset-0 rounded-full bg-red/30" />
        <span className="absolute left-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border-[2.5px] border-white bg-red">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="#fff">
            <circle cx="7" cy="3.6" r="2.4" />
            <path d="M2.6 13 C2.6 9.4 4.6 7.4 7 7.4 C9.4 7.4 11.4 9.4 11.4 13 Z" />
          </svg>
        </span>
      </div>
    </div>
  );
}
