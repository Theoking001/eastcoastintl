import { Chevron } from "@/components/Icons";

/** The one Hide/Show map control: a 44px circle with a caps label, used on the map and on the rail. */
export default function MapToggle({ state, onClick, className = "" }: { state: "hide" | "show"; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={state === "hide" ? "Hide map" : "Show map"}
      className={`group absolute top-6 z-10 flex w-24 flex-col items-center gap-2 text-white ${className}`}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/[0.08] transition-colors group-hover:bg-white/15">
        <Chevron dir={state === "hide" ? "left" : "right"} />
      </span>
      <span className="caps text-white/70" style={{ fontSize: 10 }}>
        {state === "hide" ? "Hide map" : "Show map"}
      </span>
    </button>
  );
}
