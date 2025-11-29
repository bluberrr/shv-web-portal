// components/home/UtopianHighlight.tsx
import Link from "next/link";
import { UtopianClassCard } from "../../components/utopian/UtopianClassCard";

const classes = [
  {
    title: "Building with emotional AI",
    level: "Intermediate",
    href: "/utopian-space",
    tagline: "Design conversations, not just prompts.",
  },
  {
    title: "World models & memory",
    level: "Advanced",
    href: "/utopian-space",
    tagline: "From static models to systems that actually remember.",
  },
];

export function UtopianHighlight() {
  return (
    <section className="section">
      <div className="container grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.1fr)] md:items-center">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Utopian Space
          </p>
          <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
            A launchpad, not a classroom.
          </h2>
          <p className="text-sm text-neutral-700 max-w-md">
            Utopian Space is where people train with the same standards as SHV:
            live sessions, real projects, and a path to build alongside the
            company&apos;s work.
          </p>
          <Link
            href="/utopian-space"
            className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Explore Utopian Space →
          </Link>
        </div>

        <div className="grid gap-4">
          {classes.map((c) => (
            <UtopianClassCard key={c.title} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
