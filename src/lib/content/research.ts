// lib/content/research.ts
import type { ResearchEntry } from "../../types/research";

const researchEntries: ResearchEntry[] = [
  {
    slug: "emotional-presence-core-layer",
    title: "Emotional presence as a core layer, not a UX add-on.",
    summary:
      "A proposed architecture for treating emotional presence as infrastructure in AI systems.",
    area: "emotional",
    publishedAt: "2025-01-28",
    tags: ["emotional-ai", "architecture"],
  },
  {
    slug: "eunoia-sigma-neuroplasticity",
    title: "Designing Eunoia Sigma around neuroplasticity.",
    summary:
      "How neuroplasticity principles can inform world model updates and long-term memory.",
    area: "neuro",
    publishedAt: "2025-02-12",
    tags: ["world-models", "neuroscience"],
  },
  {
    slug: "tiered-agi-access",
    title: "Tiered access architecture for AGI safety.",
    summary:
      "A tiered access framework for exposing different capability bands of AGI systems.",
    area: "safety",
    publishedAt: "2025-03-01",
    tags: ["safety", "policy"],
  },
];

export function getAllResearch(): ResearchEntry[] {
  return researchEntries
    .slice()
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getResearchBySlug(slug: string): ResearchEntry | undefined {
  return researchEntries.find((r) => r.slug === slug);
}

export function getResearchByArea(area: ResearchEntry["area"] | "all") {
  const all = getAllResearch();
  if (area === "all") return all;
  return all.filter((r) => r.area === area);
}
