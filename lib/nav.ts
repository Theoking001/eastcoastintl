import { frontThemes, getMoment, getStage, stageIndex, stages } from "@/lib/journey";

export type NavLink = { href: string; label: string };
export type StoryNav = { prev?: NavLink; next?: NavLink };

/**
 * The single presenting route ("story mode"). Previous/Next buttons and the
 * arrow keys both use this, so a presenter can walk the whole readout:
 * cover → challenge → journeys → themes → each stage → opportunities.
 * Moment detail and solution sit off the main line: open them from a card,
 * and Next from a solution carries on to the following stage.
 */
export function getStoryNav(pathname: string): StoryNav {
  const parts = pathname.split("/").filter(Boolean);
  const stageLink = (i: number): NavLink | undefined =>
    stages[i] ? { href: `/journey/${stages[i].id}`, label: stages[i].name } : undefined;

  if (parts.length === 0) return { next: { href: "/challenge", label: "Begin" } };
  if (parts[0] === "challenge")
    return { prev: { href: "/", label: "Cover" }, next: { href: "/journeys", label: "The journeys" } };
  if (parts[0] === "journeys")
    return { prev: { href: "/challenge", label: "The challenge" }, next: { href: "/themes", label: "Themes" } };

  if (parts[0] === "themes" && parts.length === 1)
    return {
      prev: { href: "/journeys", label: "Two journeys" },
      next: { href: `/journey/${stages[0].id}`, label: "Explore the journey" },
    };
  if (parts[0] === "themes" && parts[1]) {
    const i = frontThemes.findIndex((t) => t.id === parts[1]);
    return {
      prev: i > 0 ? { href: `/themes/${frontThemes[i - 1].id}`, label: frontThemes[i - 1].name } : { href: "/themes", label: "Themes" },
      next:
        i < frontThemes.length - 1
          ? { href: `/themes/${frontThemes[i + 1].id}`, label: frontThemes[i + 1].name }
          : { href: "/opportunities", label: "Opportunities" },
    };
  }

  if (parts[0] === "journey" && parts[1]) {
    const i = stageIndex(parts[1]);
    const stage = getStage(parts[1]);
    const afterStage = stageLink(i + 1) ?? { href: "/opportunities", label: "Opportunities" };
    if (parts.length === 2)
      return { prev: stageLink(i - 1) ?? { href: "/themes", label: "Themes" }, next: afterStage };
    const moment = getMoment(parts[2]);
    if (parts.length === 3 && stage && moment)
      return {
        prev: { href: `/journey/${stage.id}`, label: stage.name },
        next: { href: `/journey/${stage.id}/${moment.id}/solution`, label: "View the solution" },
      };
    if (parts.length === 4 && stage && moment)
      return { prev: { href: `/journey/${stage.id}/${moment.id}`, label: "Back to moment" }, next: afterStage };
  }

  if (parts[0] === "opportunities") return { prev: stageLink(stages.length - 1) };
  return {};
}

export type Section = "Overview" | "Journeys" | "Themes" | "Opportunities" | null;

export function getSection(pathname: string): Section {
  if (pathname === "/challenge" || pathname === "/journeys") return "Overview";
  if (pathname.startsWith("/journey/")) return "Journeys";
  if (pathname.startsWith("/themes")) return "Themes";
  if (pathname.startsWith("/opportunities")) return "Opportunities";
  return null;
}
