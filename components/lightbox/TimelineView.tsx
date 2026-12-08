"use client";

import { useEffect, useRef } from "react";
import { Chevron } from "@/components/Icons";
import MomentCard from "@/components/MomentCard";
import { journey, momentsForStage, stages, themes } from "@/lib/journey";

type Props = {
  scrollToStage: { index: number; nonce: number } | null;
  themeFilter: string | null;
  stageFilter: string;
  onThemeFilter: (id: string | null) => void;
  onStageFilter: (id: string) => void;
  onOpenMoment: (id: string) => void;
};

/** Journey heading, filters, and the long horizontally scrolling timeline of moments by stage. */
export default function TimelineView({ scrollToStage, themeFilter, stageFilter, onThemeFilter, onStageFilter, onOpenMoment }: Props) {
  const departures = journey.intro.journeys[0];
  const scroller = useRef<HTMLDivElement>(null);
  const groups = useRef<Record<string, HTMLElement | null>>({});

  // Clicking the map scrolls the timeline to that stage (it doesn't filter).
  useEffect(() => {
    if (!scrollToStage) return;
    const el = groups.current?.[stages[scrollToStage.index]?.id];
    const box = scroller.current;
    if (el && box) box.scrollTo({ left: el.offsetLeft - 24, behavior: "smooth" });
  }, [scrollToStage]);

  const visibleStages = stages.filter((s) => stageFilter === "all" || s.id === stageFilter);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="px-[58px] pb-7 pt-8 pr-40">
        <p className="caps text-red" style={{ fontSize: 13 }}>
          Journey {departures.number}
        </p>
        <h2 className="mt-2 text-[48px] leading-[1.05] tracking-[-0.025em]">{departures.title}</h2>
        <p className="mt-2 max-w-[820px] font-serif text-lg leading-[1.5] text-muted">{departures.summary}</p>
      </div>
      <div className="border-t border-line px-[58px] py-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="caps mr-1 text-subtle">Filter by theme</span>
          <button
            type="button"
            aria-pressed={themeFilter === null}
            onClick={() => onThemeFilter(null)}
            className={`rounded-full px-4 py-[7px] text-[13px] ${themeFilter === null ? "bg-ink text-paper" : "border border-line text-muted hover:text-ink"}`}
          >
            All themes
          </button>
          {themes.map((t) => {
            const on = themeFilter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => onThemeFilter(on ? null : t.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-[5px] text-[13px] ${on ? "border-ink bg-ink text-paper" : "border-line bg-paper text-muted hover:text-ink"}`}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: t.color }} aria-hidden />
                {t.name}
              </button>
            );
          })}
          <label className="relative ml-auto inline-flex items-center">
            <span className="sr-only">Stage</span>
            <select
              value={stageFilter}
              onChange={(e: { target: { value: string } }) => onStageFilter(e.target.value)}
              className="appearance-none rounded-full border border-line-strong bg-paper py-[7px] pl-4 pr-9 text-[13px] text-ink"
            >
              <option value="all">Stage: All</option>
              {stages.map((s) => (
                <option key={s.id} value={s.id}>
                  Stage: {s.name}
                </option>
              ))}
            </select>
            <Chevron dir="down" size={12} className="pointer-events-none absolute right-3.5 text-ink" />
          </label>
        </div>
      </div>
      <div className="relative min-h-0 flex-1">
        <div ref={scroller} className="h-full overflow-x-auto overflow-y-hidden">
          <div className="relative flex h-full w-max pb-8 pl-[26px] pr-32">
            <span className="pointer-events-none absolute left-0 right-0 top-[230px] h-px bg-line" aria-hidden />
            {visibleStages.map((s) => {
              const items = momentsForStage(s.id).filter((m) => !themeFilter || m.themes.includes(themeFilter));
              return (
                <section key={s.id} ref={(el: HTMLElement | null) => { if (groups.current) groups.current[s.id] = el; }} className="relative flex flex-col gap-7 border-l border-line px-8" aria-label={s.name}>
                  <header>
                    <p className="caps text-red">Stage {String(s.number).padStart(2, "0")}</p>
                    <h3 className="mt-1.5 text-[28px] tracking-[-0.015em]">{s.name}</h3>
                  </header>
                  <div className="flex items-start gap-6">
                    {items.length ? (
                      items.map((m) => <MomentCard key={m.id} moment={m} onOpen={m.placeholder ? undefined : () => onOpenMoment(m.id)} />)
                    ) : (
                      <p className="w-[260px] pt-10 font-serif text-base text-subtle">No moments for this theme at this stage.</p>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-r from-transparent to-paper" aria-hidden />
        <span className="caps pointer-events-none absolute bottom-3 right-8 text-subtle">Scroll →</span>
      </div>
    </div>
  );
}
