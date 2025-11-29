// app/(marketing)/legal/terms/page.tsx

export default function TermsPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Legal · Terms
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Terms of use.
          </h1>
          <p className="text-sm text-neutral-700">
            These terms describe how you may use SHV&apos;s websites, products,
            and services. Using them implies agreement with these terms.
          </p>
        </header>

        <article className="card-base p-5 space-y-4 text-sm text-neutral-800">
          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              1. Acceptable use
            </h2>
            <p>
              SHV products may not be used for illegal activity, harm, abuse,
              harassment, or any purpose that conflicts with safety, privacy,
              or applicable law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              2. No guaranteed availability
            </h2>
            <p>
              SHV may modify, pause, or discontinue services as needed.
              Reasonable efforts will be made to avoid unnecessary disruption,
              but operation is not guaranteed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              3. Intellectual property
            </h2>
            <p>
              SHV retains rights to its models, systems, brand, and underlying
              technology. Using an interface or API does not grant ownership of
              those systems.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              4. Limitation of liability
            </h2>
            <p>
              SHV systems are powerful but not perfect. They may make mistakes
              or fail. Use them as tools, not single points of truth or control,
              especially in safety-critical settings.
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}
