"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Play } from "@/components/Icons";
import ThemePill from "@/components/ThemePill";
import { getStage, type Moment } from "@/lib/journey";

const toSeconds = (t: string) => t.split(":").reduce((acc, p) => acc * 60 + Number(p), 0);
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Full-bleed concept film over the whole lightbox, with the solution information overlaid. */
export default function VideoView({ moment, onBack }: { moment: Moment; onBack: () => void }) {
  const s = moment.solution;
  const stage = getStage(moment.stage);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const total = s.duration ? toSeconds(s.duration) : 0;
  const [duration, setDuration] = useState(total);
  const progress = duration ? Math.min(1, time / duration) : 0;
  const currentChapter = s.chapters.reduce((acc, c, k) => (time >= toSeconds(c.time) ? k : acc), 0);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const onTime = () => setTime(v.currentTime);
    const onMeta = () => setDuration(v.duration || total);
    const onEnd = () => setPlaying(false);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    v.addEventListener("ended", onEnd);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("loadedmetadata", onMeta);
      v.removeEventListener("ended", onEnd);
    };
  }, [total]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };
  const seek = (t: number) => {
    const v = video.current;
    if (v) v.currentTime = t;
    setTime(t);
  };

  return (
    <div className="absolute inset-0 z-20 overflow-hidden bg-ink text-paper">
      {s.video ? (
        <video ref={video} src={s.video} poster={moment.photo ?? undefined} className="absolute inset-0 h-full w-full object-cover" playsInline onClick={toggle} />
      ) : moment.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={moment.photo} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : null}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/65 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[560px] bg-gradient-to-t from-ink/90 to-transparent" />

      <button type="button" onClick={onBack} className="absolute left-16 top-9 inline-flex items-center gap-2 text-base">
        <ArrowLeft size={18} />
        <span className="underline underline-offset-2">{moment.title}</span>
        <span className="text-white/70">/&nbsp; Concept film</span>
      </button>

      {!playing && (
        <button
          type="button"
          onClick={toggle}
          disabled={!s.video}
          aria-label={s.video ? "Play the concept film" : "Concept film to come"}
          className="absolute left-1/2 top-[calc(50%-60px)] flex h-[104px] w-[104px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/95 text-ink disabled:opacity-80"
        >
          <Play size={34} />
        </button>
      )}
      {!s.video && <p className="caps absolute left-1/2 top-[calc(50%+16px)] -translate-x-1/2 text-white/80">Concept film to come</p>}

      <div className="absolute bottom-[140px] left-16 flex w-[680px] flex-col gap-3.5">
        <p className="caps text-[#ff8a99]">Suggested solution &nbsp;·&nbsp; Moment {moment.number} &nbsp;·&nbsp; {stage?.name}</p>
        <h2 className="text-[48px] leading-[1.05] tracking-[-0.025em]">{s.name}</h2>
        <div><ThemePill id={s.theme} onDark /></div>
        <p className="font-serif text-lg leading-[1.5] text-white/85">{s.summary}</p>
      </div>

      {s.chapters.length > 0 && (
        <div className="absolute bottom-[140px] right-16 flex w-[420px] flex-col gap-2">
          <p className="caps text-white/70">Chapters</p>
          {s.chapters.map((c, k) => {
            const on = k === currentChapter;
            return (
              <button
                key={c.time}
                type="button"
                onClick={() => seek(toSeconds(c.time))}
                className={`flex items-center gap-3.5 rounded-lg border px-4 py-3 text-left text-[15px] ${on ? "border-white/40 bg-white/15" : "border-white/15 bg-ink/35 text-white/80"}`}
              >
                <span className="caps">{c.time}</span>
                {c.title}
              </button>
            );
          })}
        </div>
      )}

      <div className="absolute inset-x-16 bottom-[88px] h-1 rounded bg-white/30">
        <div className="h-full rounded bg-paper" style={{ width: `${progress * 100}%` }} />
        {duration > 0 && s.chapters.slice(1).map((c) => (
          <span key={c.time} className="absolute -top-[3px] h-2.5 w-0.5 bg-white/85" style={{ left: `${(toSeconds(c.time) / duration) * 100}%` }} />
        ))}
        <span className="absolute -top-[5px] h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-paper" style={{ left: `${progress * 100}%` }} />
      </div>
      <div className="absolute inset-x-16 bottom-10 flex items-center gap-5">
        <button type="button" onClick={toggle} disabled={!s.video} aria-label={playing ? "Pause" : "Play"} className="disabled:opacity-60">
          {playing ? (
            <svg width="22" height="22" viewBox="0 0 20 20" fill="#fff" aria-hidden><path d="M5 3H8V17H5V3ZM12 3H15V17H12V3Z" /></svg>
          ) : (
            <Play size={22} />
          )}
        </button>
        <span className="caps">{fmt(time)} / {duration ? fmt(duration) : s.duration}</span>
      </div>
    </div>
  );
}
