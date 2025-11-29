// components/home/EventsStrip.tsx
import Link from "next/link";

const events = [
  {
    title: "Lokaksema 2026: Global AI Wellbeing Summit",
    date: "June 10-11 2026",
    href: "/resources/events/lokaksema-2026-global-ai-wellbeing-summit",
  },
  {
    title: "Utopian Space Global Hackathon-26",
    date: "January 2026",
    href: "/resources/events/utopian-space-global-hackathon-26",
  },
];

export function EventsStrip() {
  return (
    <section className="section">
      <div className="container space-y-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Events
          </p>
          <Link
            href="/resources/events"
            className="text-[0.7rem] font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {events.map((event) => (
            <Link
              key={event.href}
              href={event.href}
              className="flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3 text-xs hover:border-neutral-900 transition-colors"
            >
              <div>
                <p className="font-medium text-neutral-950">{event.title}</p>
                <p className="text-[0.7rem] text-neutral-600">{event.date}</p>
              </div>
              <span className="text-[0.7rem] font-medium text-neutral-900">
                Details →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
