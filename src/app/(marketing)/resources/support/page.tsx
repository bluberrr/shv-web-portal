// app/(marketing)/resources/support/page.tsx
import Link from "next/link";

export default function SupportPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Resources · Support
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Support &amp; help.
          </h1>
          <p className="text-sm text-neutral-700">
            For product issues, account problems, or developer access questions,
            this is the right place to start.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-start">
          <div className="card-base p-6 space-y-4">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Submit a support request
            </h2>
            <SupportForm />
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Before you write
              </h3>
              <p className="text-sm text-neutral-700">
                Check the FAQ and developer docs to see if your question
                already has a clear answer. It&apos;ll usually be faster.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-medium text-neutral-900">
                <Link
                  href="/resources/faq"
                  className="underline-offset-4 hover:underline"
                >
                  FAQ
                </Link>
                <span>•</span>
                <Link
                  href="/developers/docs"
                  className="underline-offset-4 hover:underline"
                >
                  Developer docs
                </Link>
              </div>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Response time
              </h3>
              <p className="text-sm text-neutral-700">
                SHV is still in an intense build phase; responses may prioritize
                issues that block active usage or safety-sensitive questions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SupportForm() {
  return (
    <form className="space-y-4">
      <div className="space-y-1.5">
        <label
          htmlFor="support-email"
          className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
        >
          Email
        </label>
        <input
          id="support-email"
          type="email"
          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900"
          placeholder="you@example.com"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="support-type"
          className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
        >
          Request type
        </label>
        <select
          id="support-type"
          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900"
        >
          <option value="">Select a type</option>
          <option value="account">Account</option>
          <option value="billing">Billing</option>
          <option value="developer">Developer / API</option>
          <option value="bug">Bug / technical issue</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="support-message"
          className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
        >
          Details
        </label>
        <textarea
          id="support-message"
          rows={5}
          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900"
          placeholder="Include relevant context, steps to reproduce, or links."
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        Submit
      </button>
    </form>
  );
}
