// src/components/home/ResearchSection.tsx
// One large featured paper beside a scrolling column. No card backgrounds —
// the image is the card and the text sits under it on the page surface.
import { FeatureScroll } from "./FeatureScroll";

const FEATURED = {
  title: "Evidence-Carrying Anomaly Discovery",
  href: "/research/ecad",
  tag: "research",
  summary:
    "A method for deciding when an unusual object in a telescope survey counts as a discovery: a stated error rate, replication across independent exposures, an evidence trail, a simulation study and a pre-registered protocol.",
  media: "research-ecad" as const,
};

const ITEMS = [
  { title: "Axiom: how intelligence finds stable structure", href: "/research/axiom", tag: "Foundational research", media: "axiom" as const },
  { title: "CRSTO: behaviour-aware compression", href: "/research/crsto", tag: "Compression", media: "crsto" as const },
  { title: "MG-SGLoRA: steering a trained model without retraining it", href: "/research/mg-sglora", tag: "Model control", media: "mg-sglora" as const },
  { title: "Publishing when there are results, and not before", href: "/research", tag: "Policy", media: "research-policy" as const },
];

export function ResearchSection() {
  return (
    <FeatureScroll
      id="research"
      heading="Research that feeds the stack."
      sub="Everything we publish is something we needed ourselves first."
      allHref="/research"
      allLabel="All research"
      featured={FEATURED}
      items={ITEMS}
    />
  );
}