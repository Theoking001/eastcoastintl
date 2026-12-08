import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import StoryNav from "@/components/StoryNav";
import ThemeTag from "@/components/ThemeTag";
import { getMoment, getStage, stages } from "@/lib/journey";

export function generateStaticParams() {
  return stages.flatMap((s) => s.moments.map((m) => ({ stage: s.id, moment: m })));
}

export default async function SolutionPage({ params }: { params: Promise<{ stage: string; moment: string }> }) {
  const { stage: sid, moment: mid } = await params;
  const stage = getStage(sid);
  const moment = getMoment(mid);
  if (!stage || !moment || !stage.moments.includes(moment.id)) notFound();
  const s = moment.solution;

  return (
    <div className="flex flex-1 flex-col px-[62px] pb-10 pt-4">
      <Breadcrumb
        items={[
          { label: "Delayed departures", href: "/journeys" },
          { label: stage.name, href: `/journey/${stage.id}` },
          { label: moment.touchpoints[1] ?? moment.title, href: `/journey/${stage.id}/${moment.id}` },
          { label: "Solution" },
        ]}
      />
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <p className="caps text-red" style={{ fontSize: 13 }}>
          Suggested solution
        </p>
        <ThemeTag themeId={s.theme} />
      </div>
      <h1 className="mt-3.5 text-[56px] leading-[1.02] tracking-[-0.025em]">{s.name}</h1>
      <p className="mt-3 max-w-[900px] text-[22px] leading-[1.5] text-muted">{s.summary}</p>

      <div className="mt-7 flex h-[260px] items-center justify-center rounded-xl bg-line">
        <span className="caps text-subtle">Concept visual</span>
      </div>

      <h2 className="caps mt-8 text-subtle">How it works</h2>
      <ol className="mt-3.5 grid grid-cols-1 gap-5 md:grid-cols-3">
        {s.steps.map((step, i) => (
          <li key={i} className="flex flex-col gap-2 rounded-xl border border-line bg-paper p-6">
            <span className="caps text-red">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[22px] tracking-[-0.01em]">{step.title}</span>
            <span className="text-base leading-[1.5] text-muted">{step.body}</span>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex items-center gap-3.5 rounded-lg bg-ink px-5 py-3.5 text-paper">
        <span className="caps text-line-strong">Backstage</span>
        <span className="text-base">{s.backstage}</span>
      </div>
      <StoryNav />
    </div>
  );
}
