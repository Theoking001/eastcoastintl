import Link from "next/link";
import type { Moment } from "@/lib/journey";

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

export default function MomentCard({ moment, href }: { moment: Moment; href: string }) {
  return (
    <Link
      href={href}
      className="group block w-[420px] shrink-0 overflow-hidden rounded-xl bg-paper shadow-card transition-transform duration-200 hover:-translate-y-0.5"
    >
      <Photo src={moment.photo} alt={moment.title} className="h-[359px]" />
      <div className="flex flex-col gap-2.5 px-6 pb-6 pt-5">
        <div className="caps flex justify-between text-subtle">
          <span>{moment.number}</span>
          <span>{moment.tag}</span>
        </div>
        <p className="text-2xl tracking-[-0.02em] text-ink group-hover:underline group-hover:underline-offset-4">{moment.title}</p>
      </div>
    </Link>
  );
}
