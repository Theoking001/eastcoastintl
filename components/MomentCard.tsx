import ThemePill from "@/components/ThemePill";
import { getStage, type Moment } from "@/lib/journey";

export function Photo({ src, alt, className = "" }: { src: string | null; alt: string; className?: string }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={`block w-full object-cover ${className}`} />;
  }
  return (
    <div className={`flex w-full items-center justify-center bg-line ${className}`}>
      <span className="caps text-subtle">Photo</span>
    </div>
  );
}

/** Moment card: photo, number + stage, title, theme pills. Opens the idea card. */
export default function MomentCard({ moment, onOpen, width = 340 }: { moment: Moment; onOpen?: () => void; width?: number }) {
  const stage = getStage(moment.stage);
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={!onOpen || moment.placeholder}
      style={{ width }}
      className="group block shrink-0 overflow-hidden rounded-xl bg-paper text-left shadow-card transition-transform duration-200 enabled:hover:-translate-y-0.5 disabled:cursor-default"
    >
      <Photo src={moment.photo} alt={moment.title} className="aspect-[420/359]" />
      <div className="flex flex-col gap-2.5 px-6 pb-6 pt-5">
        <div className="caps flex justify-between text-subtle">
          <span>{moment.number}</span>
          <span>{stage?.name}</span>
        </div>
        <p className="text-2xl tracking-[-0.02em] text-ink group-enabled:group-hover:underline group-enabled:group-hover:underline-offset-4">{moment.title}</p>
        <div className="flex flex-wrap gap-2">
          {moment.themes.map((t) => (
            <ThemePill key={t} id={t} />
          ))}
        </div>
      </div>
    </button>
  );
}
