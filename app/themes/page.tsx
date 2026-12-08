import Link from "next/link";
import Header from "@/components/Header";
import StageTrack from "@/components/StageTrack";
import StoryNav from "@/components/StoryNav";
import { themes, type Theme } from "@/lib/journey";

function ThemeCard({ t }: { t: Theme }) {
  const body = (
    <>
      <span className="h-2" style={{ background: t.color }} />
      {/* space reserved for the theme illustration */}
      <span className="flex h-[170px] items-center justify-center" style={{ background: `${t.color}24` }}>
        <span className="caps text-subtle" style={{ fontSize: 11 }}>Illustration</span>
      </span>
      <span className="flex flex-1 flex-col gap-3 p-7">
        <span className="text-[26px] leading-[1.12] tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">{t.name}</span>
        <span className="font-serif text-base leading-[1.5] text-muted">{t.description}</span>
        <span className="mt-auto pt-4"><StageTrack theme={t} /></span>
      </span>
    </>
  );
  const cls = "group flex min-h-[520px] flex-col overflow-hidden rounded-xl border border-line bg-paper";
  return t.everyStage ? <div className={cls}>{body}</div> : <Link href={`/themes/${t.id}`} className={cls}>{body}</Link>;
}

export default function Themes() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex flex-1 flex-col px-[120px] pb-9 pt-16">
        <p className="caps text-red" style={{ fontSize: 13 }}>Themes</p>
        <h1 className="mt-3 text-[clamp(44px,4.5vw,72px)] leading-[1.02] tracking-[-0.025em]">Five themes, many ideas</h1>
        <p className="mt-6 max-w-[1000px] font-serif text-[22px] leading-[1.5] text-muted">
          Five themes shape how passengers experience a disrupted departure. Each one runs across several stages of the journey, so a theme is a thread rather than a single fix.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 xl:grid-cols-5">
          {themes.map((t) => <ThemeCard key={t.id} t={t} />)}
        </div>
        <StoryNav />
      </main>
    </div>
  );
}
