// app/(marketing)/company/page.tsx
import Link from "next/link";

export default function CompanyPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Company
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            SHV Groups — the parent intelligence company.
          </h1>
          <p className="text-sm text-neutral-700">
            SHV Groups is a multi-division intelligence lab working on AGI,
            emotional AI, neuroscience, space, and creative systems. This is
            where you understand the people, principles, and structure behind
            the work.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <CompanyCard
            title="About"
            description="How SHV came together, what it stands for, and how the divisions fit into one vision."
            href="/company/about"
          />
          <CompanyCard
            title="Vision"
            description="Where SHV is going—its long-term view on AGI, emotional presence, and human futures."
            href="/company/vision"
          />
          <CompanyCard
            title="Ethics & safety"
            description="The guardrails, principles, and processes that shape how SHV deploys intelligence."
            href="/company/ethics-safety"
          />
          <CompanyCard
            title="Careers"
            description="Work with SHV across research, engineering, design, operations, and more."
            href="/company/careers"
          />
          <CompanyCard
            title="Contact"
            description="Reach out to SHV for collaborations, partnerships, media, and more."
            href="/company/contact"
          />
        </div>
      </div>
    </section>
  );
}

type CompanyCardProps = {
  title: string;
  description: string;
  href: string;
};

function CompanyCard({ title, description, href }: CompanyCardProps) {
  return (
    <Link
      href={href}
      className="card-base flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
    >
      <div className="space-y-3">
        <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
          {title}
        </h2>
        <p className="text-sm text-neutral-700">{description}</p>
      </div>
      <span className="mt-4 text-xs font-medium text-neutral-900">
        Open section →
      </span>
    </Link>
  );
}
