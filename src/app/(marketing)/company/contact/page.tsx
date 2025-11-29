// app/(marketing)/company/contact/page.tsx

export default function CompanyContactPage() {
  return (
    <section className="section">
      <div className="container space-y-10">
        <header className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            Company · Contact
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Get in touch with SHV.
          </h1>
          <p className="text-sm text-neutral-700">
            Use this form to reach SHV Groups about collaborations, media,
            partnerships, research, or anything that needs a direct line. For
            support with products, please use the support page instead.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-start">
          <div className="card-base p-6">
            <ContactForm />
          </div>

          <div className="space-y-6">
            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                General directions
              </h2>
              <p className="text-sm text-neutral-700">
                Keep messages specific. Include what you&apos;re working on, how
                SHV can actually help, and any context that would make the
                conversation faster and more precise.
              </p>
            </div>

            <div className="card-base p-5 space-y-3">
              <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                Support & developers
              </h2>
              <p className="text-sm text-neutral-700">
                For questions about accounts, billing, or developer access,
                please use the support or developer pages so they route to the
                right team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  return (
    <form className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900"
            placeholder="Your full name"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="topic"
          className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
        >
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900"
        >
          <option value="">Select a topic</option>
          <option value="partnership">Partnership</option>
          <option value="research">Research / collaboration</option>
          <option value="media">Media / press</option>
          <option value="careers">Careers</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900"
          placeholder="Tell SHV what you’re building or asking about."
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        Send message
      </button>
    </form>
  );
}
