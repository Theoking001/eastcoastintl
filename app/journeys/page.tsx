import { Suspense } from "react";
import Header from "@/components/Header";
import { Lock } from "@/components/Icons";
import ExploreJourney from "@/components/lightbox/ExploreJourney";
import StoryNav from "@/components/StoryNav";
import { journey } from "@/lib/journey";

export default function Journeys() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex flex-1 flex-col px-[120px] pb-9 pt-16">
        <p className="caps text-red" style={{ fontSize: 13 }}>
          Two journeys
        </p>
        <h1 className="mt-3 text-[clamp(44px,4.5vw,72px)] leading-[1.02] tracking-[-0.025em]">Where disruption is felt most</h1>
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {journey.intro.journeys.map((j) =>
            j.locked ? (
              <section key={j.id} aria-disabled className="relative flex min-h-[500px] flex-col gap-5 rounded-xl border border-line bg-off p-11">
                <div className="flex items-center justify-between">
                  <p className="caps text-subtle">Journey {j.number}</p>
                  <span className="caps inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-subtle">
                    <Lock size={14} /> Coming soon
                  </span>
                </div>
                <div className="flex flex-col gap-5 opacity-40">
                  <h2 className="text-5xl tracking-[-0.02em]">{j.title}</h2>
                  <p className="font-serif text-lg leading-[1.5] text-muted">{j.body}</p>
                  <ul className="flex flex-wrap gap-2">
                    {j.stages.map((s, i) => (
                      <li key={s} className="rounded-full border border-line bg-off px-3.5 py-2 text-[15px]">{i + 1}&nbsp; {s}</li>
                    ))}
                  </ul>
                </div>
                <span className="absolute bottom-[90px] left-1/2 flex h-[72px] w-[72px] -translate-x-1/2 items-center justify-center rounded-full border border-line bg-paper text-subtle">
                  <Lock size={28} />
                </span>
              </section>
            ) : (
              <section key={j.id} className="flex min-h-[500px] flex-col gap-5 rounded-xl bg-ink p-11 text-paper">
                <div className="flex items-center justify-between">
                  <p className="caps text-aqua">Journey {j.number}</p>
                  <p className="caps text-white/70">Explore now</p>
                </div>
                <h2 className="text-5xl tracking-[-0.02em]">{j.title}</h2>
                <p className="font-serif text-lg leading-[1.5] text-white/80">{j.body}</p>
                <ul className="flex flex-wrap gap-2">
                  {j.stages.map((s, i) => (
                    <li key={s} className="rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-2 text-[15px]">{i + 1}&nbsp; {s}</li>
                  ))}
                </ul>
                <Suspense fallback={null}>
                  <ExploreJourney />
                </Suspense>
              </section>
            ),
          )}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-10 text-base">
          <p className="caps text-subtle">How to read the map</p>
          <span className="flex items-center gap-2.5"><span className="h-3.5 w-3.5 rounded-full border-2 border-paper bg-red ring-1 ring-red" /> The traveller</span>
          <span className="flex items-center gap-2.5"><span className="h-3.5 w-3.5 rounded-full bg-aqua" /> Stages they pass through</span>
          <span className="flex items-center gap-2.5"><span className="h-3.5 w-3.5 rounded-full bg-ink" /> Click a zone to jump to it</span>
          <span className="flex items-center gap-2.5"><span className="h-3.5 w-3.5 rounded-full bg-line-strong" /> Hide the map for more room</span>
        </div>
        <StoryNav />
      </main>
    </div>
  );
}
