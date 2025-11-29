// components/home/ShvInOneLook.tsx
const stats = [
  {
    label: "Core divisions",
    value: "6",
    detail: "From AGI & emotional AI to space and hospitality.",
  },
  {
    label: "Focus areas",
    value: "3",
    detail: "Intelligence, presence, and real-world systems.",
  },
  {
    label: "Timeline",
    value: "Decades",
    detail: "SHV plans around generations, not features.",
  },
];

export function ShvInOneLook() {
  return (
    <section className="section">
      <div className="container space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              SHV in one look
            </p>
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              One brain, many frontiers.
            </h2>
          </div>
          <p className="max-w-md text-xs text-neutral-600">
            SHV Groups is structured around a single intelligence stack—used
            across research, deployment, creative work, and future spaces.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="card-base p-4 space-y-2 border-neutral-200"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-500">
                {item.label}
              </p>
              <p className="text-2xl font-semibold text-neutral-950">
                {item.value}
              </p>
              <p className="text-xs text-neutral-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
