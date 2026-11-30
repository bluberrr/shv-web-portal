// src/components/forms/ShvForm.tsx
//
// One form for Contact and Support, in the site's own style: filled fields,
// no outlined boxes, topics as a row of choices instead of a dropdown, and
// errors shown in place instead of a browser alert.
//
// Submissions go to Formspree (the same endpoints the old pages used) and
// land on /thank-you when they succeed.
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

export type Topic = { value: string; label: string; hint?: string };

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "url";
  placeholder?: string;
  required?: boolean;
  half?: boolean;
};

const FIELD =
  "w-full rounded-[14px] bg-[#f4f4f8] px-4 py-3.5 text-[15.5px] text-neutral-950 outline-none ring-1 ring-transparent transition-shadow duration-200 placeholder:text-neutral-400 focus:ring-[#4436e8] disabled:opacity-60";

type FormProps = {
  endpoint: string;
  topics: Topic[];
  fields: Field[];
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
  topicLabel?: string;
};

/** The topic can be preset from the address, e.g. /company/contact?topic=press. */
export function ShvForm(props: FormProps) {
  return (
    <Suspense fallback={null}>
      <FormInner {...props} />
    </Suspense>
  );
}

function FormInner({
  endpoint,
  topics,
  fields,
  messageLabel = "Message",
  messagePlaceholder,
  submitLabel = "Send",
  topicLabel = "What is this about?",
}: FormProps) {
  const router = useRouter();
  const params = useSearchParams();
  const preset = params?.get("topic");
  const [topic, setTopic] = useState<string>(topics.some((t) => t.value === preset) ? (preset as string) : "");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const active = topics.find((t) => t.value === topic);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!topic) {
      setError("Choose what your message is about, so it reaches the right person.");
      return;
    }
    setError(null);
    setSending(true);
    const data = new FormData(e.currentTarget);
    data.set("topic", topic);
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) {
        router.push("/thank-you");
        return;
      }
      setError("Your message did not go through. Please try again, or email contact@shvgroups.com directly.");
    } catch {
      setError("We could not reach the server. Check your connection and try again, or email contact@shvgroups.com.");
    }
    setSending(false);
  }

  return (
    <form onSubmit={submit} className="space-y-8" noValidate={false}>
      <fieldset>
        <legend className="text-[15px] font-medium">{topicLabel}</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map((t) => {
            const on = t.value === topic;
            return (
              <button
                key={t.value}
                type="button"
                aria-pressed={on}
                onClick={() => setTopic(t.value)}
                className={`rounded-full px-4 py-2 text-[14px] transition-colors duration-200 ${
                  on ? "bg-neutral-950 text-white" : "bg-[#f4f4f8] text-neutral-700 hover:text-neutral-950"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        {active?.hint && <p className="mt-3 text-[14px] leading-[1.55] text-neutral-500">{active.hint}</p>}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={`block ${f.half ? "" : "sm:col-span-2"}`}>
            <span className="text-[14px] text-neutral-500">
              {f.label}
              {!f.required && <span className="text-neutral-400"> (optional)</span>}
            </span>
            <input
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              placeholder={f.placeholder}
              disabled={sending}
              className={`mt-2 ${FIELD}`}
            />
          </label>
        ))}
        <label className="block sm:col-span-2">
          <span className="text-[14px] text-neutral-500">{messageLabel}</span>
          <textarea
            name="message"
            rows={6}
            required
            placeholder={messagePlaceholder}
            disabled={sending}
            className={`mt-2 resize-y ${FIELD}`}
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="text-[14.5px] leading-[1.5] text-[#6f60ff]">
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center rounded-full bg-neutral-950 px-7 py-3.5 text-[15.5px] font-medium text-white transition-opacity duration-300 hover:opacity-[0.88] disabled:opacity-50"
        >
          {sending ? "Sending" : submitLabel}
        </button>
        <p className="text-[13.5px] text-neutral-400">
          We use what you send only to reply. See the{" "}
          <a href="/legal/privacy" className="underline underline-offset-4 hover:text-neutral-700">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
