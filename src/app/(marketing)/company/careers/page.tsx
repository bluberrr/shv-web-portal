// app/(marketing)/company/careers/page.tsx
import Link from "next/link";

const roles = [
  {
    title: "Research Engineer – AGI & World Models",
    division: "SHV Tech & Research",
    location: "Remote / Hybrid",
    type: "Full-time",
  },
  {
    title: "Machine Learning Engineer – Emotional AI",
    division: "SHV Tech & Research",
    location: "Remote / Hybrid",
    type: "Full-time",
  },
  {
    title: "Platform Engineer – AI Systems",
    division: "SHV AI Systems",
    location: "Remote / Hybrid",
    type: "Full-time",
  },
  {
    title: "Computational Neuroscientist",
    division: "BioEngineering & Neural Biology",
    location: "Remote / Hybrid",
    type: "Full-time / Fellowship",
  },
];

export default function CareersPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Company · Careers
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Work on systems that actually matter.
          </h1>
          <p className="text-sm text-neutral-700">
            SHV hires slowly and intentionally. The company looks for people who
            think across disciplines, handle ambiguity, and take responsibility
            for the systems they touch.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Open roles
              </h2>
              {roles.length === 0 ? (
                <p className="text-sm text-neutral-700">
                  There are no public roles listed right now. You can still send
                  a speculative application explaining what you want to build
                  with SHV.
                </p>
              ) : (
                <ul className="space-y-3">
                  {roles.map((role) => (
                    <li
                      key={role.title}
                      className="rounded-xl border border-neutral-200 px-4 py-3 text-sm"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                        <div>
                          <p className="font-semibold text-neutral-950">
                            {role.title}
                          </p>
                          <p className="text-xs text-neutral-600">
                            {role.division}
                          </p>
                        </div>
                        <div className="text-xs text-neutral-600 sm:text-right">
                          <p>{role.location}</p>
                          <p>{role.type}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                How SHV works
              </h3>
              <p className="text-sm text-neutral-700">
                Small, focused teams. High ownership. A mix of deep research and
                ruthless practicality. People are trusted with real context—not
                micromanaged.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Apply to SHV
              </h3>
              <p className="text-sm text-neutral-700">
                If you don&apos;t see a role that fits but you know you can
                meaningfully push SHV forward, you can still reach out.
              </p>
              <Link
                href="/company/contact"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Contact SHV about careers →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
