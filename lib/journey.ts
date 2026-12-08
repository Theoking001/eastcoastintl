import raw from "@/data/journey.json";

export type Stage = {
  id: string;
  number: number;
  name: string;
  caption: string;
  moments: string[];
  /** Position of the stop on the 750 × 1080 map. */
  stop: { x: number; y: number };
  /** Vertical band of the map that belongs to this stage. */
  zone: { y: number; h: number };
  labelY: number;
};

export type Solution = {
  name: string;
  summary: string;
  theme: string;
  steps: { title: string; body: string }[];
  backstage: string;
};

export type Moment = {
  id: string;
  number: string;
  tag: string;
  title: string;
  photo: string | null;
  theme: string;
  touchpoints: string[];
  heading: string;
  heard: string[];
  questions: string[];
  insight: string;
  solution: Solution;
};

export type Theme = {
  id: string;
  name: string;
  color: string;
  backstage: boolean;
  description: string;
};

export type Idea = {
  id: string;
  title: string;
  summary: string;
  theme: string;
  stage: string;
};

export type Journey = {
  meta: { title: string; strapline: string; eyebrow: string; footer: string };
  intro: {
    lead: string;
    challenge: string;
    why: { eyebrow: string; title: string; body: string; dark: boolean }[];
    journeys: { id: string; number: string; title: string; body: string; stages: string[]; locked: boolean }[];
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
export const frontThemes = journey.themes.filter((t) => !t.backstage);
export const backstageTheme = journey.themes.find((t) => t.backstage);

export function getStage(id: string) {
  return stages.find((s) => s.id === id);
}

export function stageIndex(id: string) {
  return stages.findIndex((s) => s.id === id);
}

export function getMoment(id: string) {
  return journey.moments.find((m) => m.id === id);
}

export function getTheme(id: string) {
  return journey.themes.find((t) => t.id === id);
}

export function ideasFor(themeId: string, stageId?: string) {
  return journey.ideas.filter((i) => i.theme === themeId && (!stageId || i.stage === stageId));
}

/** Route along the map: up the pier from the car park, then right into the gate bridge. */
export const ROUTE_PATH = "M450 990 L450 285 L486 285";
export const ROUTE_LENGTH = 990 - 285 + (486 - 450);

/** Distance along the route to a stage's stop, used to draw the travelled section. */
export function distanceTo(index: number) {
  const s = stages[index];
  if (!s) return 0;
  if (s.stop.x === 450) return 990 - s.stop.y;
  return 990 - 285 + (s.stop.x - 450);
}
