"use client";

import { Fragment } from "react";
import { ArrowLeft, ArrowRight, Play } from "@/components/Icons";
import { Photo } from "@/components/MomentCard";
import ThemePill from "@/components/ThemePill";
import { getStage, moments, type Moment } from "@/lib/journey";

/** The opened idea card: research and the suggested solution together, with a pager to step through moments. */
export default function MomentView({ moment, onBack, onOpenMoment, onWatch }: { moment: Moment; onBack: () => void; onOpenMoment: (id: string) => void; onWatch: () => void }) {
  const stage = getStage(moment.stage);
  const i = moments.findIndex((m) => m.id === moment.id);
  const prev = moments[i - 1];
  const next = moments[i + 1];

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-[58px] pb-8 pt-9 pr-40">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 text-base text-ink">
          <ArrowLeft size={18} />
          <span className="underline underline-offset-2">Delayed departures</span>
          <span className="text-muted">/&nbsp; {stage?.name}</span>
        </button>
        <div className="mt-6 grid grid-cols-[minmax(0,520px)_minmax(0,1fr)] gap-14">
          <Photo src={moment.photo} alt={moment.title} className="aspect-[520/600] rounded-xl" />
          <div>
            <p className="caps text-red" style={{ fontSize: 13 }}>
              Moment {moment.number} &nbsp;·&nbsp; {stage?.name}
            </p>
            <h2 className="mt-2.5 text-[48px] leading-[1.05] tracking-[-0.025em]">{moment.title}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {moment.themes.map((t) => (
                <ThemePill key={t} id={t} />
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-10">
              <section>
                <h3 className="caps text-subtle">What we heard</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 font-serif text-base leading-[1.5]">
                  {moment.heard.map((h) => <li key={h}>{h}</li>)}
                </ul>
              </section>
              <section>
                <h3 className="caps text-subtle">Questions</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 font-serif text-base leading-[1.5]">
                  {moment.questions.map((q) => <li key={q}>{q}</li>)}
                </ul>
              </section>
            </div>
            <div className="mt-8 grid grid-cols-[1fr_auto_1fr] items-stretch gap-4">
              <section className="flex flex-col gap-3 rounded-xl border border-line bg-wash p-7">
                <h3 className="caps text-subtle">Insight</h3>
                <p className="text-[22px] leading-[1.25] tracking-[-0.01em]">{moment.insight}</p>
              </section>
              <span className="self-center text-2xl text-red" aria-hidden>→</span>
              <section className="flex flex-col gap-3 rounded-xl border border-red bg-paper p-7">
                <h3 className="caps text-red">Suggested solution</h3>
                <p className="text-[22px] leading-[1.25] tracking-[-0.01em]">{moment.solution.name}</p>
                <p className="font-serif text-base leading-[1.5] text-muted">{moment.solution.summary}</p>
                <button type="button" onClick={onWatch} className="mt-auto inline-flex items-center gap-2.5 self-start rounded-full bg-accent py-2 pl-2 pr-5 text-[17px] text-paper hover:brightness-95">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper text-accent"><Play /></span>
                  Watch the solution
                  {moment.solution.duration && <span className="caps text-white/80">{moment.solution.duration}</span>}
                </button>
              </section>
            </div>
          </div>
        </div>
      </div>
      <footer className="grid grid-cols-[1fr_auto_1fr] items-center gap-6 border-t border-line px-[58px] py-6">
        {prev ? (
          <button type="button" onClick={() => onOpenMoment(prev.id)} className="inline-flex h-12 items-center gap-2.5 justify-self-start rounded-full border border-line-strong bg-paper pl-5 pr-6 text-[17px] hover:bg-off">
            <ArrowLeft /> {prev.number}&nbsp; {prev.title}
          </button>
        ) : <span aria-hidden />}
        <div className="flex flex-col items-center gap-2">
          <ol className="flex items-center">
            {moments.map((m, k) => (
              <Fragment key={m.id}>
                {k > 0 && <span className={`h-[1.5px] w-7 ${k <= i ? "bg-ink" : "bg-line"}`} aria-hidden />}
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenMoment(m.id)}
                    aria-current={k === i ? "step" : undefined}
                    aria-label={`Moment ${m.number}: ${m.title}`}
                    className={`caps flex h-9 w-9 items-center justify-center rounded-full ${k === i ? "bg-ink text-paper" : k < i ? "border border-ink text-ink" : "border border-line-strong text-subtle"}`}
                  >
                    {m.number}
                  </button>
                </li>
              </Fragment>
            ))}
          </ol>
          <span className="caps text-subtle" style={{ fontSize: 10 }}>Moment {i + 1} of {moments.length}</span>
        </div>
        {next ? (
          <button type="button" onClick={() => onOpenMoment(next.id)} className="inline-flex h-12 items-center gap-2.5 justify-self-end rounded-full bg-ink pl-6 pr-5 text-[17px] text-paper hover:bg-[#0a2438]">
            {next.number}&nbsp; {next.title} <ArrowRight />
          </button>
        ) : <span aria-hidden />}
      </footer>
    </div>
  );
}
