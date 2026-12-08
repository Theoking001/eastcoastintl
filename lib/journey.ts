import raw from "@/data/journey.json";

export type Stage = {
  id: string;
  number: number;
  name: string;
  short: string;
  caption: string;
  /** Position of the stop on the 750 × 1080 map. */
  stop: { x: number; y: number };
  /** Vertical band of the map that belongs to this stage. */
  zone: { y: number; h: number };
  labelY: number;
};

export type Chapter = { time: string; title: string };

export type Solution = {
  name: string;
  summary: string;
  theme: string;
  /** Path to the concept film, e.g. "/films/m02.mp4". Null shows the poster. */
  video: string | null;
  duration: string;
  chapters: Chapter[];
};

export type Moment = {
  id: string;
  number: string;
  stage: string;
  title: string;
  placeholder?: boolean;
  photo: string | null;
  themes: string[];
  heading: string;
  heard: string[];
  questions: string[];
  insight: string;
  solution: Solution;
};

export type Theme = { id: string; name: string; color: string; everyStage: boolean; description: string };
export type Idea = { id: string; title: string; summary: string; theme: string; stage: string };

export type JourneyCard = {
  id: string;
  number: string;
  title: string;
  body: string;
  summary: string;
  stages: string[];
  locked: boolean;
};

export type Journey = {
  meta: { title: string; strapline: string; eyebrow: string; footer: string; coverPhoto: string; coverCredit: string };
  intro: {
    lead: string;
    challenge: string;
    why: { eyebrow: string; title: string; body: string; dark: boolean }[];
    journeys: JourneyCard[];
  };
  stages: Stage[];
  moments: Moment[];
  themes: Theme[];
  ideas: Idea[];
  opportunities: {
    moments: { stage: string; text: string }[];
    areas: { theme: string; title: string; body: string }[];
  };
};

export const journey = raw as Journey;
export const stages = journey.stages;
export const themes = journey.themes;
/** Themes with their own lens screen (the every-stage theme is shown on the overview only). */
export const lensThemes = themes.filter((t) => !t.everyStage);
/** Real moments, in order, without placeholders: used for numbering and the pager. */
export const moments = journey.moments.filter((m) => !m.placeholder);

export const getStage = (id: string) => stages.find((s) => s.id === id);
export const stageIndex = (id: string) => stages.findIndex((s) => s.id === id);
export const getMoment = (id: string) => journey.moments.find((m) => m.id === id);
export const getTheme = (id: string) => themes.find((t) => t.id === id);
export const momentsForStage = (stageId: string) => journey.moments.filter((m) => m.stage === stageId);
export const ideasFor = (themeId: string, stageId?: string) =>
  journey.ideas.filter((i) => i.theme === themeId && (!stageId || i.stage === stageId));

/** Route along the map: up the pier from the car park, then right into the gate bridge. */
export const ROUTE_PATH = "M450 990 L450 285 L486 285";
export const ROUTE_LENGTH = 990 - 285 + (486 - 450);

export function distanceTo(index: number) {
  const s = stages[index];
  if (!s) return 0;
  return s.stop.x === 450 ? 990 - s.stop.y : 990 - 285 + (s.stop.x - 450);
}
