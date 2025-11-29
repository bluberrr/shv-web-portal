// app/(dashboard)/developer-console/page.tsx
import Link from "next/link";
import { AuthGuard } from "../../../lib/auth-guard";

export default function DeveloperConsolePage() {
  const mockProjects = [
    {
      name: "Default project",
      status: "Active",
      usage: "0 requests this month",
    },
  ];

  const hasKeys = false;

  return (
    <AuthGuard>
      <section className="section">
        <div className="container space-y-8">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Developer
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Developer console.
            </h1>
            <p className="text-sm text-neutral-700">
              API keys, projects, and usage for building on top of SHV.
            </p>
          </header>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)]">
            <div className="space-y-6">
              <div className="card-base p-5 space-y-3">
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  Projects
                </h2>
                {mockProjects.length === 0 ? (
                  <p className="text-sm text-neutral-700">
                    You don&apos;t have any projects yet. You&apos;ll be able to
                    create one when developer access opens on your account.
                  </p>
                ) : (
                  <ul className="space-y-3 text-sm text-neutral-700">
                    {mockProjects.map((project) => (
                      <li
                        key={project.name}
                        className="flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3"
                      >
                        <div>
                          <p className="font-medium text-neutral-950">
                            {project.name}
                          </p>
                          <p className="text-xs text-neutral-600">
                            {project.usage}
                          </p>
                        </div>
                        <p className="text-xs font-medium text-neutral-600">
                          {project.status}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="card-base p-5 space-y-3">
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  API keys
                </h2>
                {hasKeys ? (
                  <p className="text-sm text-neutral-700">
                    Your API keys will show here. Keep them secret—anyone with a
                    key can use your quota.
                  </p>
                ) : (
                  <p className="text-sm text-neutral-700">
                    Keys will be generated here once developer access is enabled
                    on your account. For now, follow the docs to prepare your
                    integration.
                  </p>
                )}
                <Link
                  href="/developers/docs"
                  className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
                >
                  Read developer docs →
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card-base p-5 space-y-3">
                <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                  Usage & limits
                </h3>
                <p className="text-sm text-neutral-700">
                  When live, this panel will show your current usage, rate
                  limits, and costs over time.
                </p>
                <p className="text-xs text-neutral-500">
                  For early access or higher limits, you&apos;ll be able to
                  reach out directly from here.
                </p>
              </div>

              <div className="card-base p-5 space-y-3">
                <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                  Support
                </h3>
                <p className="text-sm text-neutral-700">
                  If you run into issues integrating with SHV, share logs,
                  request details, and context so the team can debug faster.
                </p>
                <Link
                  href="/resources/support"
                  className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
                >
                  Contact support →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AuthGuard>
  );
}
