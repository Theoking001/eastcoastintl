import { getTheme } from "@/lib/journey";

export default function ThemePill({ id, onDark = false }: { id: string; onDark?: boolean }) {
  const t = getTheme(id);
  if (!t) return null;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-[5px] text-[13px] ${
        onDark ? "border-white/40 bg-white text-muted" : "border-line bg-paper text-muted"
      }`}
    >
      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: t.color }} aria-hidden />
      {t.name}
    </span>
  );
}
