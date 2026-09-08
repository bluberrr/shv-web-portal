// src/components/home/NotebookSection.tsx
// Same shape as research: one featured piece, a scrolling column beside it.
// Adding entries lengthens the scroll rather than changing the layout.
import { FeatureScroll } from "./FeatureScroll";

const FEATURED = {
  title: "The End of Brute Force",
  href: "/resources/blog/the-end-of-brute-force",
  tag: "Notebook",
  summary:
    "Why the future of AI isn't bigger models, and why we're betting on 450 million parameters.",
  media: "notebook-brute-force" as const,
};

const ITEMS = [
  { title: "Designing Eunoia as a generational engine", href: "/resources/blog/designing-eunoia-from-theory-to-architecture", tag: "Notebook", media: "notebook-generational" as const },
  { title: "A wooden log and an iron bracelet", href: "/eunoia", tag: "Argument", media: "notebook-log-bracelet" as const },
  { title: "Lokaksema 2026: Global AI Wellbeing Summit", href: "/resources/events/lokaksema-2026-global-ai-wellbeing-summit", tag: "Event · June 2026", media: "event-lokaksema" as const },
];

export function NotebookSection() {
  return (
    <FeatureScroll
      id="notebook"
      heading="From the notebook."
      allHref="/resources/blog"
      allLabel="All writing"
      featured={FEATURED}
      items={ITEMS}
      topPad={false}
    />
  );
}