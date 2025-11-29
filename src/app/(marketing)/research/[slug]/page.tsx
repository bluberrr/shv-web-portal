// app/(marketing)/research/[slug]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";

type ResearchPageProps = {
  params: {
    slug: string;
  };
};

const researchEntries = [
  {
    slug: "computational-neuroscience-initiative",
    title: "Computational Neuroscience Initiative",
    category: "Neuroscience",
    summary:
      "Mapping neural dynamics and biological learning into next-generation AI.",
    body: [
      "This initiative focuses on translating mechanisms like synaptic plasticity, oscillations, and circuit-level organization into computational frameworks.",
      "The goal is to design models that can adapt over time in a brain-like way, maintaining stability while continuously integrating new information.",
    ],
  },
  {
    slug: "generational-learning-architectures",
    title: "Generational Learning Architectures",
    category: "AGI",
    summary:
      "Architectures that treat AI systems as evolving entities across generations.",
    body: [
      "Instead of retraining models from scratch, generational architectures enable staged evolution—where new capabilities are layered without erasing the past.",
      "This line of research underpins Eunoia, SHV's AGI engine, enabling it to grow with controlled inheritance and experimentation.",
    ],
  },
  {
    slug: "emotional-intelligence-in-agents",
    title: "Emotional Intelligence in Agents",
    category: "Emotional AI",
    summary:
      "A framework for agents that understand tone, context, and attachment.",
    body: [
      "The work explores how agents can model emotional state, attachment style, and conversational pacing while staying safe and grounded.",
      "It informs Velin and other SHV emotional systems, ensuring that presence is designed with care, not just pattern-matching.",
    ],
  },
];

export default function ResearchDetailPage({ params }: ResearchPageProps) {
  const entry = researchEntries.find((e) => e.slug === params.slug);

  if (!entry) {
    notFound();
  }

  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Research · {entry.category}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {entry.title}
          </h1>
          <p className="max-w-2xl text-sm text-neutral-700">{entry.summary}</p>
        </header>

        <article className="card-base p-5 space-y-4 text-sm text-neutral-800">
          {entry.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </article>

        <div className="flex flex-wrap gap-3 text-xs text-neutral-600">
          <Link
            href="/research"
            className="underline-offset-4 hover:underline"
          >
            ← Back to all research
          </Link>
          <span>•</span>
          <Link
            href="/products/eunoia"
            className="underline-offset-4 hover:underline"
          >
            See how this research powers Eunoia
          </Link>
        </div>
      </div>
    </section>
  );
}
