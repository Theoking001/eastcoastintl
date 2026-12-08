import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import PaLogo from "@/components/PaLogo";
import StoryNav from "@/components/StoryNav";
import { journey } from "@/lib/journey";

export default function Cover() {
  return (
    <main className="relative flex min-h-screen overflow-hidden bg-ink text-paper">
      <StoryNav keysOnly />
      <div className="relative z-10 flex max-w-[1060px] flex-1 flex-col px-[120px] py-[72px]">
        {/* primary logo, used exactly as specified */}
        <PaLogo size={120} />
        <div className="mt-auto">
          <p className="caps text-white/70" style={{ fontSize: 14 }}>{journey.meta.eyebrow}</p>
          <div className="mt-5 h-1 w-20 bg-red" />
          <h1 className="mt-8 max-w-[11ch] text-[clamp(64px,7vw,128px)] leading-[1.02] tracking-[-0.03em]">{journey.meta.title}</h1>
          <p className="mt-8 max-w-[760px] font-serif text-[26px] leading-[1.45] text-white/80">{journey.intro.lead}</p>
          <Link href="/challenge" className="mt-12 inline-flex h-12 items-center gap-2.5 rounded-full bg-paper pl-7 pr-6 text-lg text-ink hover:bg-off">
            Begin <ArrowRight />
          </Link>
        </div>
        <p className="caps mt-16 text-white/50">{journey.meta.footer}</p>
      </div>
      {/* cover photo panel: add the licensed image at public/cover.jpg */}
      <div
        className="absolute inset-y-0 right-0 hidden w-[37.5%] bg-ink bg-cover bg-center lg:block"
        style={{ backgroundImage: `url(${journey.meta.coverPhoto})` }}
        role="img"
        aria-label="East Coast Intl. terminal"
      >
        <span className="caps absolute bottom-6 right-6 text-white/80" style={{ fontSize: 10 }}>{journey.meta.coverCredit}</span>
      </div>
    </main>
  );
}
