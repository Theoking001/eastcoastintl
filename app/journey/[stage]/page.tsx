import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import MomentCard from "@/components/MomentCard";
import StoryNav from "@/components/StoryNav";
import { getMoment, getStage, stages, type Moment } from "@/lib/journey";

export function generateStaticParams() {
  return stages.map((s) => ({ stage: s.id }));
}

export default async function StagePage({ params }: { params: Promise<{ stage: string }> }) {
  const { stage: id } = await params;
  const stage = getStage(id);
  if (!stage) notFound();
  const moments = stage.moments.map(getMoment).filter((m): m is Moment => !!m);

  return (
    <div className="flex flex-1 flex-col px-[62px] pb-10 pt-4">
      <Breadcrumb items={[{ label: "Delayed departures", href: "/journeys" }, { label: stage.name }]} />
      <div className="mt-6 border-l border-line pl-[22px]">
        <p className="caps text-red" style={{ fontSize: 13 }}>
          Stage {String(stage.number).padStart(2, "0")}
        </p>
        <h1 className="mt-2 text-[clamp(56px,5vw,88px)] leading-[1.02] tracking-[-0.025em]">{stage.name}</h1>
        <p className="mt-4 text-[22px] leading-[1.5] text-muted">{stage.caption}</p>

        <div className="relative mt-10">
          <div className="absolute left-[-84px] right-[-62px] top-[180px] h-px bg-line" aria-hidden />
          <div className="relative flex flex-wrap gap-6">
            {moments.map((m) => (
              <MomentCard key={m.id} moment={m} href={`/journey/${stage.id}/${m.id}`} />
            ))}
          </div>
        </div>
      </div>
      <StoryNav />
    </div>
  );
}
