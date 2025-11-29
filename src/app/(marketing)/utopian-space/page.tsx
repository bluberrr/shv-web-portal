// app/(marketing)/utopian-space/page.tsx
import Link from "next/link";

export default function UtopianSpacePage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Platform
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Utopian Space — a launchpad, not a classroom.
          </h1>
          <p className="text-sm text-neutral-700">
            Utopian Space is SHV&apos;s platform where people come to learn,
            build, and launch. It combines live classes, intense practice, and a
            path into SHV projects and ecosystems.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                How Utopian Space works
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Live, focused classes with practitioners and experts.</li>
                <li>• Projects that force real decision-making and ownership.</li>
                <li>• Feedback loops grounded in SHV&apos;s standards.</li>
                <li>• A path to collaborate with SHV or launch under its label.</li>
              </ul>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Tracks & themes
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• AI &amp; AGI foundations.</li>
                <li>• Emotional AI and presence design.</li>
                <li>• Computational neuroscience &amp; systems thinking.</li>
                <li>• Storytelling, creative tech, and narrative design.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Classes & pricing
              </h3>
              <p className="text-sm text-neutral-700">
                Live sessions start from ₹100, designed to be intense but
                accessible. Some are short sprints; others are longer cohorts.
              </p>
              <Link
                href="/resources/events"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                View upcoming sessions →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                For learners
              </h3>
              <p className="text-sm text-neutral-700">
                Utopian Space is for people who care more about building than
                certificates—who want intensity, not checklists.
              </p>
              <Link
                href="/login"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Log in to learner portal →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                For instructors
              </h3>
              <p className="text-sm text-neutral-700">
                SHV invites practitioners to teach and build tracks inside
                Utopian Space, with a focus on real skills and outcomes.
              </p>
              <Link
                href="/company/contact"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Apply as an instructor →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
