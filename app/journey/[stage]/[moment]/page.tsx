import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import StoryNav from "@/components/StoryNav";
import { getMoment, getStage, stages } from "@/lib/journey";

export function generateStaticParams() {
  return stages.flatMap((s) => s.moments.map((m) => ({ stage: s.id, moment: m })));
}

export default async function MomentPage({ params }: { params: Promise<{ stage: string; moment: string }> }) {
  const { stage: sid, moment: mid } = await params;
  const stage = getStage(sid);
  const moment = getMoment(mid);
  if (!stage || !moment || !stage.moments.includes(moment.id)) notFound();
  const activeTouchpoint = Math.min(1, moment.touchpoints.length - 1);
  const solutionHref = `/journey/${stage.id}/${moment.id}/solution`;

  return (
    <div className="flex flex-1 flex-col px-[62px] pb-10 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Breadcrumb
          items={[
            { label: "Delayed departures", href: "/journeys" },
            { label: stage.name, href: `/journey/${stage.id}` },
            { label: moment.touchpoints[activeTouchpoint] ?? moment.title },
          ]}
        />
        <ul className="flex flex-wrap gap-2.5" aria-label="Touchpoints">
          {moment.touchpoints.map((t, i) => (
            <li
              key={t}
              className={`rounded-full px-[18px] py-2.5 text-base ${
                i === activeTouchpoint ? "bg-ink text-paper" : "border border-line bg-paper text-ink"
              }`}
            >
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="py-9">
        <p className="caps text-red" style={{ fontSize: 13 }}>
          Moment {moment.number} &nbsp;·&nbsp; Stage {String(stage.number).padStart(2, "0")}
        </p>
        <h1 className="mt-2.5 text-[56px] leading-[1.02] tracking-[-0.025em]">{moment.heading}</h1>
      </div>

      <div className="grid grid-cols-1 gap-12 pb-9 lg:grid-cols-2">
        <section>
          <h2 className="caps text-subtle">What we heard</h2>
          <ul className="mt-3.5 list-disc space-y-2.5 pl-5 text-[17px] leading-[1.5]">
            {moment.heard.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="caps text-subtle">Questions</h2>
          <ul className="mt-3.5 list-disc space-y-2.5 pl-5 text-[17px] leading-[1.5]">
            {moment.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="flex flex-col items-stretch gap-5 lg:flex-row lg:items-center">
        <section className="flex min-h-[300px] flex-1 flex-col gap-3.5 rounded-xl border border-line bg-wash p-8">
          <h2 className="caps text-subtle">Insight</h2>
          <p className="text-[28px] leading-[1.2] tracking-[-0.015em]">{moment.insight}</p>
        </section>
        <span className="self-center text-[28px] text-red" aria-hidden>
          →
        </span>
        <section className="flex min-h-[300px] flex-1 flex-col gap-3.5 rounded-xl border border-red bg-paper p-8">
          <h2 className="caps text-red">Suggested solution</h2>
          <p className="text-[28px] leading-[1.2] tracking-[-0.015em]">{moment.solution.name}</p>
          <p className="text-[17px] leading-[1.5] text-muted">{moment.solution.summary}</p>
          <Link href={solutionHref} className="mt-auto text-[17px] text-red underline underline-offset-4">
            View the solution →
          </Link>
        </section>
      </div>
      <StoryNav />
    </div>
  );
}
