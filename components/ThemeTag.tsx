import { getTheme } from "@/lib/journey";

export default function ThemeTag({ themeId, boxed = true }: { themeId: string; boxed?: boolean }) {
  const t = getTheme(themeId);
  if (!t) return null;
  return (
    <span
      className={`caps inline-flex items-center gap-2 text-subtle ${
        boxed ? "rounded-full border border-line bg-paper px-3 py-1.5" : ""
      }`}
      style={{ fontSize: 11 }}
    >
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.color }} aria-hidden />
      {t.name}
    </span>
  );
}
