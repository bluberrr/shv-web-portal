// components/home/DivisionsSection.tsx
import Link from "next/link";

const divisions = [
  {
    name: "SHV Tech & Research",
    href: "/divisions/tech-and-research",
    summary: "Core AGI, emotional AI, and foundational architectures.",
  },
  {
    name: "SHV AI Systems",
    href: "/divisions/ai-systems",
    summary: "APIs, infra, and deployments to real products.",
  },
  {
    name: "BioEngineering & Neural Biology",
    href: "/divisions/bioengineering-neural-biology",
    summary: "Brains, neuroplasticity, and world-model inspired design.",
  },
];

export function DivisionsSection() {
  return (
    <section className="section">
      <div className="container space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Divisions
            </p>
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              One company, focused teams.
            </h2>
          </div>
          <Link
            href="/divisions"
            className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            See all divisions →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {divisions.map((division) => (
            <Link
              key={division.href}
              href={division.href}
              className="card-base p-4 space-y-2 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-transform"
            >
              <p className="text-sm font-semibold text-neutral-950">
                {division.name}
              </p>
              <p className="text-xs text-neutral-600">{division.summary}</p>
              <span className="text-[0.7rem] font-medium text-neutral-900">
                Open division →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
