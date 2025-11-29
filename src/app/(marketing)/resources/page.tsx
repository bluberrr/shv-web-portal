// app/(marketing)/resources/page.tsx
import Link from "next/link";

export default function ResourcesPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Resources
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Keep up with SHV.
          </h1>
          <p className="text-sm text-neutral-700">
            Stories, events, press, and support—for people who work with SHV,
            build on its systems, or just want to understand what is happening.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <ResourceCard
            title="Blog"
            description="Long-form notes on AGI, emotional AI, research, and how SHV thinks."
            href="/resources/blog"
          />
          <ResourceCard
            title="Events"
            description="Launches, live sessions, and SHV gatherings online and offline."
            href="/resources/events"
          />
          <ResourceCard
            title="Press"
            description="Official announcements, statements, and media resources."
            href="/resources/press"
          />
          <ResourceCard
            title="FAQ"
            description="Quick answers to common questions about SHV, products, and access."
            href="/resources/faq"
          />
          <ResourceCard
            title="Support"
            description="Help with accounts, developer access, or product issues."
            href="/resources/support"
          />
        </div>
      </div>
    </section>
  );
}

type ResourceCardProps = {
  title: string;
  description: string;
  href: string;
};

function ResourceCard({ title, description, href }: ResourceCardProps) {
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
        Open →
      </span>
    </Link>
  );
}
