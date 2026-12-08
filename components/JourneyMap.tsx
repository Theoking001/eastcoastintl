"use client";

import { useRouter } from "next/navigation";
import MapToggle from "@/components/MapToggle";
import { distanceTo, ROUTE_LENGTH, ROUTE_PATH, stages } from "@/lib/journey";

type Lens = { color: string; counts: number[] };

type Props = {
  /** Index of the current stage; -1 for none (e.g. the cover). */
  activeIndex?: number;
  /** Theme lens: draws the theme's line beside the route instead of the traveller. */
  lens?: Lens;
  onHide?: () => void;
  interactive?: boolean;
};

const MOVE = "600ms var(--ease-standard)";

export default function JourneyMap({ activeIndex = -1, lens, onHide, interactive = true }: Props) {
  const router = useRouter();
  const active = activeIndex >= 0 ? stages[activeIndex] : undefined;
  const showTraveller = !lens && !!active;
  const travelled = active ? distanceTo(activeIndex) : 0;

  return (
    <div className="relative h-full shrink-0 bg-ink" style={{ aspectRatio: "750 / 1080" }}>
      <svg viewBox="0 0 750 1080" className="block h-full w-full" role="img" aria-label="Map of the departure journey, from ground transport to the gate">
        <image href="/map/journey-map-base.svg" width={750} height={1080} />

        {/* Highlighted zone for the current stage */}
        {stages.map((s, i) => (
          <rect
            key={`zone-${s.id}`}
            x={0}
            y={s.zone.y}
            width={750}
            height={s.zone.h}
            fill="var(--pa-aqua)"
            opacity={!lens && i === activeIndex ? 0.08 : 0}
            style={{ transition: `opacity ${MOVE}` }}
          />
        ))}

        {/* Route, and the section the traveller has covered */}
        <path d={ROUTE_PATH} fill="none" stroke="var(--pa-ink-subtle)" strokeWidth={2.25} strokeLinejoin="round" />
        {showTraveller && (
          <path
            d={ROUTE_PATH}
            fill="none"
            stroke="var(--pa-aqua)"
            strokeWidth={2.6}
            strokeLinejoin="round"
            strokeDasharray={ROUTE_LENGTH}
            strokeDashoffset={ROUTE_LENGTH - travelled}
            style={{ transition: `stroke-dashoffset ${MOVE}` }}
          />
        )}
        {stages.map((s) => (
          <circle key={`stop-${s.id}`} cx={s.stop.x} cy={s.stop.y} r={5.5} fill="var(--pa-aqua)" stroke="#fff" strokeWidth={1.5} />
        ))}

        {/* Theme lens line */}
        {lens && (
          <g>
            <rect x={472} y={285} width={4} height={990 - 285} fill={lens.color} />
            {stages.map((s, i) => (
              <g key={`lens-${s.id}`}>
                <circle cx={474} cy={s.stop.y} r={9} fill={lens.color} stroke="#fff" strokeWidth={2.5} />
                <text x={490} y={s.stop.y + 3} fill="#fff" opacity={0.8} fontSize={9} letterSpacing={0.7} style={{ fontFamily: "var(--font-label)" }}>
                  {lens.counts[i] ?? 0} {lens.counts[i] === 1 ? "IDEA" : "IDEAS"}
                </text>
              </g>
            ))}
          </g>
        )}

        {/* Stage labels */}
        {stages.map((s, i) => {
          const on = !!lens || i === activeIndex;
          return (
            <g key={`label-${s.id}`} opacity={on ? 1 : 0.5} style={{ transition: `opacity ${MOVE}` }}>
              <circle cx={45} cy={s.labelY} r={11} fill="var(--pa-aqua)" stroke={on && !lens ? "#fff" : "none"} strokeWidth={1.5} />
              <text x={45} y={s.labelY + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--pa-ink)">
                {s.number}
              </text>
              <text x={66} y={s.labelY - 1} fontSize={13.5} fill="#fff">
                {s.name}
              </text>
              <text x={66} y={s.labelY + 13} fontSize={9.75} fill="#fff" opacity={0.65}>
                {s.caption}
              </text>
            </g>
          );
        })}

        {/* Traveller */}
        {active && (
          <g
            aria-hidden
            opacity={showTraveller ? 1 : 0}
            style={{ transform: `translate(${active.stop.x}px, ${active.stop.y}px)`, transition: `transform ${MOVE}` }}
          >
            <circle r={17} fill="var(--pa-red)" opacity={0.28} />
            <circle r={11} fill="var(--pa-red)" stroke="#fff" strokeWidth={2.5} />
            <g transform="translate(-7 -7.5)" fill="#fff">
              <circle cx={7} cy={3.6} r={2.4} />
              <path d="M2.6 13 C2.6 9.4 4.6 7.4 7 7.4 C9.4 7.4 11.4 9.4 11.4 13 Z" />
            </g>
          </g>
        )}

        {/* Click a zone to jump to that stage */}
        {interactive &&
          stages.map((s) => (
            <rect
              key={`hot-${s.id}`}
              x={0}
              y={s.zone.y}
              width={750}
              height={s.zone.h}
              fill="transparent"
              role="link"
              tabIndex={0}
              aria-label={`Go to ${s.name}`}
              className="cursor-pointer outline-none focus-visible:fill-white/5"
              onClick={() => router.push(`/journey/${s.id}`)}
              onKeyDown={(e: { key: string }) => {
                if (e.key === "Enter" || e.key === " ") router.push(`/journey/${s.id}`);
              }}
            />
          ))}
      </svg>
      {onHide && <MapToggle state="hide" onClick={onHide} />}
    </div>
  );
}
