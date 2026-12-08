import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import Header from "@/components/Header";
import JourneyMap from "@/components/JourneyMap";
import StoryNav from "@/components/StoryNav";
import { frontThemes, getTheme, ideasFor, stages } from "@/lib/journey";

export function generateStaticParams() {
  return frontThemes.map((t) => ({ id: t.id }));
}

export default async function ThemeLens({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const theme = getTheme(id);
  if (!theme || theme.backstage) notFound();
  const n = frontThemes.findIndex((t) => t.id === theme.id) + 1;
  const counts = stages.map((s) => ideasFor(theme.id, s.id).length);

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className="h-full shrink-0" aria-label="Journey map, showing this theme">
        <JourneyMap lens={{ color: theme.color, counts }} />
      </aside>
      <main className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-off">
        <Header />
        <div className="flex flex-1 flex-col px-[62px] pb-10 pt-4">
          <Breadcrumb items={[{ label: "Themes", href: "/themes" }, { label: theme.name }]} />
          <p className="caps mt-6 flex items-center gap-2.5 text-red" style={{ fontSize: 13 }}>
            <span className="h-3 w-3 rounded-full" style={{ background: theme.color }} aria-hidden />
            Theme {String(n).padStart(2, "0")} &nbsp;·&nbsp; Front stage
          </p>
          <h1 className="mt-2.5 text-[56px] leading-[1.02] tracking-[-0.025em]">{theme.name}</h1>
          <p className="mt-3 max-w-[1000px] text-xl leading-[1.5] text-muted">{theme.description}</p>

          <ol className="mt-8 flex flex-col gap-3">
            {[...stages].reverse().map((s) => {
              const ideas = ideasFor(theme.id, s.id);
              return (
                <li key={s.id} className="flex items-center gap-6 rounded-xl border border-line bg-paper px-6 py-[18px]">
                  <div className="w-[200px] shrink-0">
                    <p className="caps text-subtle">Stage {String(s.number).padStart(2, "0")}</p>
                    <p className="text-[17px]">{s.name}</p>
                  </div>
                  <span className="h-12 w-1 shrink-0 rounded" style={{ background: theme.color }} aria-hidden />
                  <div className="flex-1">
                    {ideas.length ? (
                      ideas.map((i) => (
                        <div key={i.id}>
                          <p className="text-[22px] tracking-[-0.01em]">{i.title}</p>
                          <p className="text-base text-muted">{i.summary}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-base text-subtle">No ideas yet</p>
                    )}
                  </div>
                  <Link href={`/journey/${s.id}`} className="text-[15px] text-muted underline underline-offset-2 hover:text-ink">
                    Stage →
                  </Link>
                </li>
              );
            })}
          </ol>
          <StoryNav />
        </div>
      </main>
    </div>
  );
}
