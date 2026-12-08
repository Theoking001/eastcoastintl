import { ideasFor, stages, type Theme } from "@/lib/journey";

/** "Where it shows up": a mini journey along the bottom of a theme card. */
export default function StageTrack({ theme }: { theme: Theme }) {
  const ideas = ideasFor(theme.id);
  const present = new Set(theme.everyStage ? stages.map((s) => s.id) : ideas.map((i) => i.stage));
  const count = theme.everyStage ? "Every stage" : ideas.length ? `${ideas.length} ${ideas.length === 1 ? "idea" : "ideas"}` : "Not yet mapped";
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center justify-between">
        <span className="caps text-subtle" style={{ fontSize: 10 }}>
          Where it shows up
        </span>
        <span className="caps rounded-full border border-line bg-off px-2.5 py-1 text-ink" style={{ fontSize: 10 }}>
          {count}
        </span>
      </div>
      <ol className="relative grid grid-cols-5">
        <span className="absolute left-[10%] right-[10%] top-[7px] h-0.5 bg-line" aria-hidden />
        {stages.map((s) => {
          const on = present.has(s.id);
          return (
            <li key={s.id} className="relative flex flex-col items-center gap-1.5" title={s.name}>
              <span
                className={`h-4 w-4 rounded-full ${on ? "border-2 border-paper" : "m-0.5 h-3 w-3 border-[1.5px] border-line-strong bg-paper"}`}
                style={on ? { background: theme.color } : undefined}
              />
              <span className="text-[11px] text-muted">{s.short}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
