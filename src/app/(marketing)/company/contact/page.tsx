// app/(marketing)/company/contact/page.tsx
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Stop the default page reload
    setIsSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // IMPORTANT: Put your real Formspree URL right here
      const response = await fetch("https://formspree.io/f/mojknrao", {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json", // This tells Formspree NOT to redirect to their site
        },
      });

      if (response.ok) {
        // Success! Instantly push them to your custom thank you page
        router.push("/thank-you");
      } else {
        alert("There was an issue sending your message. Please try again.");
        setIsSubmitting(false);
      }
    } catch (error) {
      alert("Network error. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="name" className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900 transition-colors"
            placeholder="Your full name"
            disabled={isSubmitting}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900 transition-colors"
            placeholder="you@example.com"
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="topic" className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600">
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          required
          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900 transition-colors"
          disabled={isSubmitting}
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
        <label htmlFor="message" className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none ring-0 focus:border-neutral-900 transition-colors"
          placeholder="Tell SHV what you’re building or asking about."
          disabled={isSubmitting}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}