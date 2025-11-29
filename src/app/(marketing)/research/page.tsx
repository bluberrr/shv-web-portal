// app/(marketing)/research/page.tsx
import Link from "next/link";

const researchEntries = [
  {
    slug: "computational-neuroscience-initiative",
    title: "Computational Neuroscience Initiative",
    category: "Neuroscience",
    summary:
      "Mapping neural dynamics and biological learning principles into AGI architectures.",
  },
  {
    slug: "generational-learning-architectures",
    title: "Generational Learning Architectures",
    category: "AGI",
    summary:
      "Designing AI that evolves across eras, instead of static one-off training runs.",
  },
  {
    slug: "emotional-intelligence-in-agents",
    title: "Emotional Intelligence in Agents",
    category: "Emotional AI",
    summary:
      "A framework for modeling emotional tone, attachment, and micro-behavior in agents.",
  },
];

export default function ResearchPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Research
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Research at SHV Groups.
          </h1>
          <p className="text-sm text-neutral-700">
            SHV research spans AGI, emotional intelligence, computational
            neuroscience, and world modeling. This hub lists selected work that
            can be shared publicly.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {researchEntries.map((entry) => (
            <Link
              key={entry.slug}
              href={`/research/${entry.slug}`}
              className="card-base flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-3">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  {entry.category}
                </span>
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {entry.title}
                </h2>
                <p className="text-sm text-neutral-700">{entry.summary}</p>
              </div>
              <span className="mt-4 text-xs font-medium text-neutral-900">
                Open research →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
