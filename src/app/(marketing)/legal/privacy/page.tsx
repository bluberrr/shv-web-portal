// app/(marketing)/legal/privacy/page.tsx

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Legal · Privacy
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Privacy Policy.
          </h1>
          <p className="text-sm text-neutral-700">
            This page describes how SHV Groups collects, uses, and protects
            information across its products, platforms, and services.
          </p>
        </header>

        <article className="card-base p-5 space-y-4 text-sm text-neutral-800">
          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              1. Information SHV may collect
            </h2>
            <p>
              SHV may collect account information, usage data, technical
              information, and content you choose to provide when you interact
              with its products or platforms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              2. How information is used
            </h2>
            <p>
              Information is used to operate and improve services, ensure
              security, comply with legal obligations, and understand how
              systems are being used. SHV does not treat your data as a product
              to be sold.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              3. Data protection &amp; retention
            </h2>
            <p>
              SHV aims to store only what is necessary, for as long as it is
              needed for legitimate purposes like providing services, improving
              systems, or meeting legal requirements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              4. Your choices
            </h2>
            <p>
              Depending on jurisdiction, you may have rights around accessing,
              correcting, or deleting your data. SHV will honor those rights to
              the extent required—and often beyond, where safe and feasible.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              5. Changes
            </h2>
            <p>
              This policy may evolve as SHV&apos;s products and obligations
              change. When it does, the updated version will be posted here with
              a new effective date.
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}
