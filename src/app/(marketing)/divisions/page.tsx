// app/(marketing)/divisions/page.tsx
import Link from "next/link";

const divisions = [
  {
    name: "SHV Tech & Research",
    slug: "tech-and-research",
    description:
      "Core AGI, emotional intelligence, and foundational AI architectures for SHV.",
  },
  {
    name: "SHV AI Systems",
    slug: "ai-systems",
    description:
      "Deploying SHV intelligence as products, APIs, and integrated systems.",
  },
  {
    name: "SHV BioEngineering & Neural Biology",
    slug: "bioengineering-neural-biology",
    description:
      "Neuro-inspired models, brain mapping, and computational neuroscience.",
  },
  {
    name: "SHV Space, Defense & Robotics",
    slug: "space-defense-robotics",
    description:
      "Autonomous systems for defense, robotics, and off-world environments.",
  },
  {
    name: "SHV Creative & Arts",
    slug: "creative-arts",
    description:
      "Storytelling, music, cinema, and visual media powered by intelligence.",
  },
  {
    name: "Hospitality & Experiences",
    slug: "hospitality-experiences",
    description:
      "Future spaces that blend intelligence, comfort, and human connection.",
  },
];

export default function DivisionsPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Divisions
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            One company, many fronts.
          </h1>
          <p className="text-sm text-neutral-700">
            SHV Groups is structured as a set of focused divisions. Each one
            pushes on a different edge of intelligence—AGI, emotional systems,
            neuroscience, space, creativity, and experiences—all coordinated
            under a single vision.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map((division) => (
            <Link
              key={division.slug}
              href={`/divisions/${division.slug}`}
              className="card-base group flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-3">
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {division.name}
                </h2>
                <p className="text-sm text-neutral-700">
                  {division.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center text-xs font-medium text-neutral-900">
                Open division
                <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-neutral-900 text-[0.6rem]">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
