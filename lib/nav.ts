import { lensThemes } from "@/lib/journey";

export type NavLink = { href: string; label: string };
export type StoryNav = { prev?: NavLink; next?: NavLink };

/**
 * The presenting route ("story mode") used by Previous/Next and the arrow keys:
 * cover → challenge → two journeys → themes → opportunities.
 * The journey itself is explored in the lightbox opened from Two journeys.
 */
export function getStoryNav(pathname: string): StoryNav {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return { next: { href: "/challenge", label: "Begin" } };
  if (parts[0] === "challenge")
    return { prev: { href: "/", label: "Cover" }, next: { href: "/journeys", label: "Two journeys" } };
  if (parts[0] === "journeys")
    return { prev: { href: "/challenge", label: "The challenge" }, next: { href: "/themes", label: "Themes" } };
  if (parts[0] === "themes" && parts.length === 1)
    return { prev: { href: "/journeys", label: "Two journeys" }, next: { href: "/opportunities", label: "Opportunities" } };
  if (parts[0] === "themes" && parts[1]) {
    const i = lensThemes.findIndex((t) => t.id === parts[1]);
    return {
      prev: i > 0 ? { href: `/themes/${lensThemes[i - 1].id}`, label: lensThemes[i - 1].name } : { href: "/themes", label: "Themes" },
      next:
        i >= 0 && i < lensThemes.length - 1
          ? { href: `/themes/${lensThemes[i + 1].id}`, label: lensThemes[i + 1].name }
          : { href: "/opportunities", label: "Opportunities" },
    };
  }
  if (parts[0] === "opportunities") return { prev: { href: "/themes", label: "Themes" } };
  return {};
}

export type Section = "Overview" | "Themes" | "Journeys" | null;

export function getSection(pathname: string): Section {
  if (pathname === "/challenge") return "Overview";
  if (pathname.startsWith("/themes")) return "Themes";
  if (pathname.startsWith("/journeys") || pathname.startsWith("/opportunities")) return "Journeys";
  return null;
}
