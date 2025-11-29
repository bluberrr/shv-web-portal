// app/(marketing)/resources/press/page.tsx
import Link from "next/link";

const pressItems = [
  {
    title: "SHV introduces Eunoia, its generational AGI engine.",
    type: "Announcement",
    href: "#",
  },
  {
    title: "Utopian Space: SHV launches a platform for builders.",
    type: "Announcement",
    href: "#",
  },
];

export default function PressPage() {
  return (
    <section className="section">
      <div className="container space-y-8">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Resources · Press
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Press &amp; media resources.
          </h1>
          <p className="text-sm text-neutral-700">
            Official statements, announcements, and a starting point for media
            who want to understand or cover SHV.
          </p>
        </header>

        <div className="space-y-5">
          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Press inquiries
            </h2>
            <p className="text-sm text-neutral-700">
              For interviews, quotes, or feature requests, please reach out via
              the company contact form and select “Media / press” as the topic.
            </p>
            <Link
              href="/company/contact"
              className="inline-flex text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              Contact SHV →
            </Link>
          </div>

          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Selected announcements
            </h2>
            {pressItems.length === 0 ? (
              <p className="text-sm text-neutral-700">
                There are no public announcements listed yet.
              </p>
            ) : (
              <ul className="space-y-2 text-sm text-neutral-700">
                {pressItems.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-medium text-neutral-950">
                        {item.title}
                      </p>
                      <p className="text-xs text-neutral-600">{item.type}</p>
                    </div>
                    {item.href !== "#" && (
                      <Link
                        href={item.href}
                        className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline"
                      >
                        Open
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
