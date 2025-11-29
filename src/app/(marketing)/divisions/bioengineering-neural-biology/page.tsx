// app/(marketing)/divisions/bioengineering-neural-biology/page.tsx
import Link from "next/link";

export default function BioengineeringDivisionPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Division
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            SHV BioEngineering &amp; Neural Biology
          </h1>
          <p className="text-sm text-neutral-700">
            The interface between brains and machines. This division explores
            how biological learning, neuroplasticity, and brain architecture can
            inform—and eventually integrate with—SHV intelligence systems.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Mission
              </h2>
              <p className="text-sm text-neutral-700">
                Understand how biological brains work at a systems level, and
                use those principles to design better AI and future interfaces
                between humans and machines.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Focus areas
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Computational models of neuroplasticity.</li>
                <li>• Brain-inspired world modeling and memory.</li>
                <li>• Mapping neural dynamics to learning algorithms.</li>
                <li>• Long-term research into neural interfaces.</li>
              </ul>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Connection to SHV products
              </h2>
              <p className="text-sm text-neutral-700">
                Work here informs Eunoia Sigma and other core models, grounding
                SHV&apos;s architecture in real neuroscience instead of abstract
                theory alone.
              </p>
              <Link
                href="/research"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                See related research →
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Collaborations
              </h3>
              <p className="text-sm text-neutral-700">
                SHV collaborates with neuroscientists, clinicians, and research
                labs. Long-term, some work here may support ethical
                bioengineering and neural augmentation projects.
              </p>
              <Link
                href="/company/contact"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Reach out about neuroscience work →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Join the division
              </h3>
              <p className="text-sm text-neutral-700">
                Ideal team members move across neuroscience, machine learning,
                and systems thinking—and are comfortable working with slow,
                multi-year problems.
              </p>
              <Link
                href="/company/careers"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                See roles at SHV →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
