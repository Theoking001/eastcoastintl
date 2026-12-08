import Link from "next/link";
import PaLogo from "@/components/PaLogo";
import StoryNav from "@/components/StoryNav";
import { journey } from "@/lib/journey";

export default function Cover() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-ink text-paper">
      <StoryNav keysOnly />
      <div className="relative z-10 flex max-w-[1060px] flex-1 flex-col px-[120px] py-[72px]">
        <PaLogo size={72} reversed />
        <div className="mt-auto">
          <p className="caps text-white/70" style={{ fontSize: 14 }}>
            {journey.meta.eyebrow}
          </p>
          <div className="mt-5 h-1 w-20 bg-red" />
          <h1 className="mt-8 max-w-[11ch] text-[clamp(64px,7vw,128px)] leading-[1.02] tracking-[-0.03em]">{journey.meta.title}</h1>
          <p className="mt-8 max-w-[860px] text-[26px] leading-[1.45] text-white/80">{journey.intro.lead}</p>
          <Link
            href="/challenge"
            className="mt-12 inline-block rounded-full bg-paper px-7 py-3.5 text-lg text-ink transition-colors hover:bg-off"
          >
            Begin &nbsp;→
          </Link>
        </div>
        <p className="caps mt-16 text-white/50">{journey.meta.footer}</p>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden h-full lg:block" style={{ aspectRatio: "750 / 1080" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/map/journey-map-base.svg" alt="" className="h-full w-full" />
        <div className="absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-ink to-transparent" />
      </div>
    </main>
  );
}
