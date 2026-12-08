import Header from "@/components/Header";
import StoryNav from "@/components/StoryNav";
import { journey } from "@/lib/journey";

export default function Challenge() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main className="flex flex-1 flex-col px-[120px] pb-12 pt-20">
        <p className="caps text-red" style={{ fontSize: 13 }}>
          The challenge
        </p>
        <h1 className="mt-4 max-w-[1480px] text-[clamp(40px,4vw,64px)] leading-[1.05] tracking-[-0.02em]">{journey.intro.challenge}</h1>
        <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {journey.intro.why.map((c) => (
            <section
              key={c.eyebrow}
              className={`flex min-h-[320px] flex-col gap-4 rounded-xl p-9 ${c.dark ? "bg-ink text-paper" : "border border-line bg-wash"}`}
            >
              <p className={`caps ${c.dark ? "text-white/70" : "text-subtle"}`}>{c.eyebrow}</p>
              <h2 className="text-[40px] leading-[1.1] tracking-[-0.02em]">{c.title}</h2>
              <p className={`font-serif text-[17px] leading-[1.5] ${c.dark ? "text-white/80" : "text-muted"}`}>{c.body}</p>
            </section>
          ))}
        </div>
        <StoryNav />
      </main>
    </div>
  );
}
