// app/(marketing)/resources/events/page.tsx
import Link from "next/link";

const events = [
  
  {
    slug: "shv-conversations",
    title: "SHV Conversations",
    date: "Quarterly",
    location: "Curated online sessions",
    summary:
      "Invite-only discussions with researchers, founders, and policymakers.",
  },
];

export default function EventsPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Resources · Events
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Events &amp; gatherings.
          </h1>
          <p className="text-sm text-neutral-700">
            Launches, intensives, and SHV-led conversations. Some are public,
            some are invite-only, all are designed to be dense with signal.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-3">
          {events.map((event) => (
            <Link
              key={event.slug}
              href={`/resources/events/${event.slug}`}
              className="card-base flex flex-col justify-between p-5 transition-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              <div className="space-y-3">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  {event.date} · {event.location}
                </p>
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  {event.title}
                </h2>
                <p className="text-sm text-neutral-700">{event.summary}</p>
              </div>
              <span className="mt-4 text-xs font-medium text-neutral-900">
                View details →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
