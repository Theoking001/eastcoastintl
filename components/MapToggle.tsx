/** The one Hide/Show map control. Sits in the same top-left spot on the map and on the rail. */
export default function MapToggle({ state, onClick }: { state: "hide" | "show"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={state === "hide" ? "Hide map" : "Show map"}
      className="group absolute left-0 top-[26px] z-10 flex w-24 flex-col items-center gap-2"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/[0.08] transition-colors group-hover:bg-white/15">
        <svg width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden>
          <path
            d={state === "hide" ? "M7.5 2.5 L4 6 L7.5 9.5" : "M4.5 2.5 L8 6 L4.5 9.5"}
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="caps text-white/70" style={{ fontSize: 10 }}>
        {state === "hide" ? "Hide map" : "Show map"}
      </span>
    </button>
  );
}
