// app/(marketing)/divisions/space-defense-robotics/page.tsx
import Link from "next/link";

export default function SpaceDefenseRoboticsDivisionPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Division
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            SHV Space, Defense &amp; Robotics
          </h1>
          <p className="text-sm text-neutral-700">
            This division builds autonomous systems for the hardest conditions:
            defense, robotics, and eventually space. It takes SHV&apos;s
            intelligence stack into environments where reliability and safety
            are non-negotiable.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Mission
              </h2>
              <p className="text-sm text-neutral-700">
                Build autonomous agents that can operate in complex, high-stakes
                environments while remaining aligned with human control and
                objectives.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Focus areas
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Robotics and control for dynamic environments.</li>
                <li>• Simulation-heavy training and evaluation.</li>
                <li>• Safe deployment patterns for defense use.</li>
                <li>• Long-horizon autonomy for future space applications.</li>
              </ul>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Principles
              </h2>
              <p className="text-sm text-neutral-700">
                Work in this division follows strict ethics and safety review,
                in alignment with SHV&apos;s AI Safety Framework and national
                regulations.
              </p>
              <Link
                href="/legal/ai-safety-framework"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Read AI Safety Framework →
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Partnerships
              </h3>
              <p className="text-sm text-neutral-700">
                SHV works with select defense and space organizations under
                tightly controlled agreements, prioritizing security and
                long-term stability.
              </p>
              <Link
                href="/company/contact"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Contact SHV about defense work →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Join the division
              </h3>
              <p className="text-sm text-neutral-700">
                This division is for people comfortable with robotics, control
                theory, simulation, and the responsibility that comes with
                high-stakes deployments.
              </p>
              <Link
                href="/company/careers"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                See careers →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
