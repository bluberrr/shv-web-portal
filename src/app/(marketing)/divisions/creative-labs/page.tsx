// app/(marketing)/divisions/creative-arts/page.tsx
import Link from "next/link";

export default function CreativeArtsDivisionPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Division
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            SHV Creative &amp; Arts
          </h1>
          <p className="text-sm text-neutral-700">
            The narrative arm of SHV. Creative &amp; Arts works with writers,
            filmmakers, musicians, and other creators to build worlds, stories,
            and experiences powered by SHV intelligence.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Mission
              </h2>
              <p className="text-sm text-neutral-700">
                Use intelligence to amplify human storytelling—without replacing
                the human at the center. The division treats art as both
                expression and infrastructure.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                What this division touches
              </h2>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>• Narrative design for SHV stories and universes.</li>
                <li>• Tools for writers, musicians, and filmmakers.</li>
                <li>• Experiential media built with SHV models.</li>
                <li>• Collaborations with independent creatives.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                For creators
              </h3>
              <p className="text-sm text-neutral-700">
                The division supports creators who want to build with
                intelligence—while keeping ownership of their work and voice.
              </p>
              <Link
                href="/company/contact"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Reach out as a creator →
              </Link>
            </div>

            <div className="card-base p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Join the division
              </h3>
              <p className="text-sm text-neutral-700">
                This division blends art direction, narrative design, and
                technical understanding of what SHV models can do.
              </p>
              <Link
                href="/company/careers"
                className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Explore roles →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
