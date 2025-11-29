// app/(marketing)/products/eunoia-sigma/page.tsx
import Link from "next/link";

export default function EunoiaSigmaPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Product · World Model
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Eunoia Sigma — a neuroplastic world model.
          </h1>
          <p className="max-w-2xl text-sm text-neutral-700">
            Eunoia Sigma is SHV&apos;s world-model layer, inspired by
            neuroplasticity. It continuously reorganizes its internal maps of
            reality as it encounters new data and tasks.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="card-base p-5 md:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              World modeling as a living map
            </h2>
            <p className="text-sm text-neutral-700">
              Instead of static embeddings, Eunoia Sigma is meant to behave like
              a living internal universe—updating connections and relationships
              as the system learns across time.
            </p>
          </div>

          <div className="card-base p-5 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Role inside SHV
            </h3>
            <p className="text-sm text-neutral-700">
              Sigma serves as the environmental backbone for Eunoia and other
              agents, giving them a coherent sense of state and context.
            </p>
          </div>
        </div>

        <div className="card-base p-5 space-y-3">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
            Research & collaborations
          </h2>
          <p className="text-sm text-neutral-700">
            Work on Eunoia Sigma intersects with computational neuroscience,
            world modeling, and reinforcement learning. SHV is interested in
            collaborating with labs exploring similar directions.
          </p>
          <Link
            href="/research"
            className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Explore related research →
          </Link>
        </div>
      </div>
    </section>
  );
}
