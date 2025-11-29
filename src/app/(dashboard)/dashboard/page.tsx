// app/(dashboard)/dashboard/page.tsx
import Link from "next/link";
import { AuthGuard } from "../../../lib/auth-guard";

export default function DashboardPage() {
  const mockName = "SHV Member"; // later: replace with user.displayName

  return (
    <AuthGuard>
      <section className="section">
        <div className="container space-y-8">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Dashboard
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Welcome back, {mockName}.
            </h1>
            <p className="text-sm text-neutral-700">
              This is your personal hub across SHV—developer access, Utopian
              Space, and account overview in one place.
            </p>
          </header>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <div className="card-base p-5 space-y-3">
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  Quick actions
                </h2>
                <div className="grid gap-3 sm:grid-cols-3 text-sm">
                  <Link
                    href="/developers"
                    className="rounded-xl border border-neutral-200 px-4 py-3 hover:border-neutral-900"
                  >
                    <p className="font-medium text-neutral-950">
                      Developer docs
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Read API docs and integration guides.
                    </p>
                  </Link>
                  <Link
                    href="/utopian-space"
                    className="rounded-xl border border-neutral-200 px-4 py-3 hover:border-neutral-900"
                  >
                    <p className="font-medium text-neutral-950">
                      Utopian Space
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Explore live classes and cohorts.
                    </p>
                  </Link>
                  <Link
                    href="/account/profile"
                    className="rounded-xl border border-neutral-200 px-4 py-3 hover:border-neutral-900"
                  >
                    <p className="font-medium text-neutral-950">
                      Manage profile
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Update your info and settings.
                    </p>
                  </Link>
                </div>
              </div>

              <div className="card-base p-5 space-y-3">
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  Developer overview
                </h2>
                <p className="text-sm text-neutral-700">
                  API usage, keys, and project status will appear here when
                  developer access is active on your account.
                </p>
                <p className="text-xs text-neutral-500">
                  Coming soon — you&apos;ll be able to see usage graphs, rate
                  limits, and individual project stats.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card-base p-5 space-y-3">
                <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                  Account snapshot
                </h3>
                <ul className="space-y-2 text-sm text-neutral-700">
                  <li>
                    Plan:{" "}
                    <span className="font-medium">Free / Beta</span>
                  </li>
                  <li>
                    Status:{" "}
                    <span className="font-medium">Active</span>
                  </li>
                  <li>
                    Role: <span className="font-medium">Member</span>
                  </li>
                </ul>
                <Link
                  href="/account/billing"
                  className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
                >
                  Manage billing →
                </Link>
              </div>

              <div className="card-base p-5 space-y-3">
                <h3 className="text-sm font-semibold tracking-tight text-neutral-950">
                  Security
                </h3>
                <p className="text-sm text-neutral-700">
                  Keep your account safe. Use strong passwords and enable
                  additional security options when they become available.
                </p>
                <Link
                  href="/account/security"
                  className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
                >
                  Review security settings →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AuthGuard>
  );
}
