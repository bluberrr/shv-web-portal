// app/(dashboard)/billing/page.tsx
import Link from "next/link";
import { AuthGuard } from "../../../lib/auth-guard";

export default function BillingPage() {
  return (
    <AuthGuard>
      <section className="section">
        <div className="container max-w-3xl space-y-6">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Account
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Billing.
            </h1>
            <p className="text-sm text-neutral-700">
              Plan, payment information, and invoices for your SHV account.
            </p>
          </header>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Current plan
              </h2>
              <p className="text-sm text-neutral-700">
                <span className="font-medium">Free / Beta</span> — you have
                limited access to SHV products while the platform is in early
                phases.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Payment method
              </h2>
              <p className="text-sm text-neutral-700">
                Billing for paid plans will appear here. You will be able to add
                or update payment methods and see renewal dates.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Invoices
              </h2>
              <p className="text-sm text-neutral-700">
                When billing is active on your account, invoices and receipts
                will be listed here for download.
              </p>
              <p className="text-xs text-neutral-500">
                Need something specific?{" "}
                <Link
                  href="/resources/support"
                  className="font-medium text-neutral-900 underline-offset-4 hover:underline"
                >
                  Contact support
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </AuthGuard>
  );
}
