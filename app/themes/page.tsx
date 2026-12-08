import Link from "next/link";
import Header from "@/components/Header";
import StoryNav from "@/components/StoryNav";
import { backstageTheme, frontThemes, ideasFor, stages } from "@/lib/journey";

export default function Themes() {
  return (
    <div className="flex min-h-screen flex-col bg-off">
      <Header />
      <main className="flex flex-1 flex-col px-[120px] pb-12 pt-16">
        <p className="caps text-red" style={{ fontSize: 13 }}>
          Themes
        </p>
        <h1 className="mt-3 text-[clamp(44px,4.5vw,72px)] leading-[1.02] tracking-[-0.025em]">Five themes, many ideas</h1>
        <p className="mt-6 max-w-[1000px] text-[22px] leading-[1.5] text-muted">
          Our ideas cluster into five themes. Each one runs across several stages of the journey, so a theme is a thread rather than a single fix.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {frontThemes.map((t) => {
            const ideas = ideasFor(t.id);
            const stageSet = new Set(ideas.map((i) => i.stage));
            return (
              <Link key={t.id} href={`/themes/${t.id}`} className="group flex min-h-[330px] flex-col overflow-hidden rounded-xl border border-line bg-paper">
                <span className="h-2" style={{ background: t.color }} />
                <span className="flex flex-1 flex-col gap-3.5 p-7">
                  <span className="caps text-subtle">Front stage</span>
                  <span className="text-[30px] leading-[1.12] tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">{t.name}</span>
                  <span className="text-[17px] leading-[1.5] text-muted">{t.description}</span>
                  <span className="mt-auto flex items-center gap-2">
                    {stages.map((s) => (
                      <span
                        key={s.id}
                        title={s.name}
                        className="h-3 w-3 rounded-full border-[1.5px]"
                        style={{ borderColor: t.color, background: stageSet.has(s.id) ? t.color : "transparent" }}
                      />
                    ))}
                    <span className="caps ml-1 text-subtle">
                      {ideas.length} {ideas.length === 1 ? "idea" : "ideas"} · {stageSet.size} {stageSet.size === 1 ? "stage" : "stages"}
                    </span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        {backstageTheme && (
          <section className="mt-8 flex flex-col gap-2.5 rounded-xl bg-ink p-8 text-paper">
            <p className="caps text-line-strong">Backstage &nbsp;·&nbsp; spans every stage</p>
            <h2 className="text-[30px] tracking-[-0.02em]">{backstageTheme.name}</h2>
            <p className="text-[17px] leading-[1.5] text-white/75">{backstageTheme.description}</p>
          </section>
        )}
        <StoryNav />
      </main>
    </div>
  );
}
