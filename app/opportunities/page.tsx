import Header from "@/components/Header";
import StoryNav from "@/components/StoryNav";
import ThemePill from "@/components/ThemePill";
import { getStage, journey } from "@/lib/journey";

export default function Opportunities() {
  const { moments, areas } = journey.opportunities;
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex flex-1 flex-col px-[120px] pb-9 pt-16">
        <p className="caps text-red" style={{ fontSize: 13 }}>
          Opportunities
        </p>
        <h1 className="mt-3 text-[clamp(44px,4.5vw,72px)] leading-[1.02] tracking-[-0.025em]">Where better design matters most</h1>
        <p className="mt-6 max-w-[1000px] font-serif text-[22px] leading-[1.5] text-muted">
          The moments of highest uncertainty in the delayed departure journey, and the opportunity areas that respond to them.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="rounded-xl bg-ink p-9 text-paper">
            <h2 className="caps text-line-strong">Moments that matter</h2>
            <ul className="mt-3">
              {moments.map((m, i) => {
                const s = getStage(m.stage);
                return (
                  <li key={i} className="border-t border-white/15 py-4">
                    <p className="caps text-aqua">
                      Stage {String(s?.number ?? i + 1).padStart(2, "0")} {s ? `· ${s.name}` : ""}
                    </p>
                    <p className="mt-1.5 text-[22px] leading-[1.3]">{m.text}</p>
                  </li>
                );
              })}
            </ul>
          </section>
          <section>
            <h2 className="caps text-subtle">Opportunity areas</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {areas.map((a, i) => (
                <article key={i} className="flex flex-col gap-2.5 rounded-xl border border-line bg-wash p-6">
                  <div><ThemePill id={a.theme} /></div>
                  <h3 className="text-2xl tracking-[-0.015em]">{a.title}</h3>
                  <p className="text-base leading-[1.5] text-muted">{a.body}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-8 flex justify-end">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-off px-6 py-3.5 text-lg text-subtle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <rect x="5" y="11" width="14" height="10" rx="2" stroke="#64778A" strokeWidth="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="#64778A" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Next: Delayed arrivals · coming soon
          </span>
        </div>
        <StoryNav />
      </main>
    </div>
  );
}
