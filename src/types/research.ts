// types/research.ts
export type ResearchArea = "agi" | "emotional" | "neuro" | "safety" | "other";

export interface ResearchEntry {
  slug: string;
  title: string;
  summary: string;
  area: ResearchArea;
  publishedAt: string; // ISO date
  tags?: string[];
}
