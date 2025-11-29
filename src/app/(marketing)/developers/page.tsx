// app/(marketing)/developers/page.tsx
import Link from "next/link";

export default function DevelopersPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            For developers
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Build on SHV intelligence.
          </h1>
          <p className="text-sm text-neutral-700">
            The developer platform is how Eunoia, Velin, and other SHV systems
            reach your products. Clean APIs, clear limits, and a roadmap built
            around responsible power.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                What you can access
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Eunoia-powered APIs for reasoning and planning.</li>
                <li>• Velin emotional AI endpoints for presence and tone.</li>
                <li>• Tools built on MG-SGLoRA and world models over time.</li>
              </ul>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Developer experience
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Modern, well-documented REST + streaming APIs.</li>
                <li>• JS/TS and Python SDKs planned.</li>
                <li>• Clear rate limits and safety guidelines.</li>
              </ul>
              <Link
                href="/developers/docs"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Go to docs →
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Console & keys
              </h3>
              <p className="text-sm text-neutral-700">
                The developer console will let you create API keys, monitor
                usage, and manage projects in one place.
              </p>
              <Link
                href="/login"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Log in to developer console →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Status & changelog
              </h3>
              <p className="text-sm text-neutral-700">
                Stay in sync with new model releases, breaking changes, and
                platform updates.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-medium text-neutral-900">
                <Link
                  href="/developers/changelog"
                  className="underline-offset-4 hover:underline"
                >
                  Changelog
                </Link>
                <span>•</span>
                <Link
                  href="/developers/status"
                  className="underline-offset-4 hover:underline"
                >
                  Status
                </Link>
              </div>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Get early access
              </h3>
              <p className="text-sm text-neutral-700">
                SHV is rolling out developer access in phases. If you&apos;re
                building something serious, we want to hear from you early.
              </p>
              <Link
                href="/company/contact"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Tell us what you&apos;re building →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
