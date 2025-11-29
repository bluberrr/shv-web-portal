// components/home/ResearchSection.tsx
import Link from "next/link";
import { ResearchCard } from "../../components/research/ResearchCard";

const researchItems = [
  {
    title: "Emotional presence as a core layer, not a UX add-on.",
    href: "/research/emotional-presence-core-layer",
    tag: "Emotional AI",
  },
  {
    title: "Designing Eunoia Sigma around neuroplasticity.",
    href: "/research/eunoia-sigma-neuroplasticity",
    tag: "World models",
  },
  {
    title: "Tiered access architecture for AGI safety.",
    href: "/research/tiered-agi-access",
    tag: "Safety",
  },
];

export function ResearchSection() {
  return (
    <section className="section">
      <div className="container space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Research
            </p>
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              Research that feeds the stack.
            </h2>
          </div>
          <Link
            href="/research"
            className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Explore research →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {researchItems.map((item) => (
            <ResearchCard key={item.href} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
