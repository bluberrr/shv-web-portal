"use client";
// The partnership enquiry form on /catalyst/partners. Posts to
// /api/catalyst/partner, which emails the team and sends a short reply.
import { useState, type FormEvent } from "react";
import { INTERESTS } from "../../content/catalyst-partners";

export function PartnerForm() {
  const [state, setState] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    setMsg("");
    try {
      const r = await fetch("/api/catalyst/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          org: f.get("org"),
          role: f.get("role"),
          interests: f.getAll("interests"),
          message: f.get("message"),
          company: f.get("company"),
        }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-[28px] border border-white/[0.12] bg-[#0b0b10] p-[clamp(28px,4vw,56px)]" role="status">
        <p className="text-[13px] text-[#c9c0ff]">Received</p>
        <p className="mt-3 text-[clamp(26px,2.6vw,36px)] font-medium leading-[1.1] tracking-[-0.03em] text-white">Thank you. We will be in touch.</p>
        <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.6] text-white/60">
          A copy of your enquiry is on its way to your inbox. A member of the Catalyst team will reply to you personally.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-[28px] border border-white/[0.12] bg-[#0b0b10] p-[clamp(22px,3.4vw,48px)]">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[13px] text-white/50">Your name</span>
          <input name="name" required autoComplete="name" className="cx-field mt-2" />
        </label>
        <label className="block">
          <span className="text-[13px] text-white/50">Work email</span>
          <input name="email" type="email" required autoComplete="email" inputMode="email" className="cx-field mt-2" />
        </label>
        <label className="block">
          <span className="text-[13px] text-white/50">Organisation</span>
          <input name="org" required autoComplete="organization" className="cx-field mt-2" />
        </label>
        <label className="block">
          <span className="text-[13px] text-white/50">Role <span className="text-white/30">(optional)</span></span>
          <input name="role" autoComplete="organization-title" className="cx-field mt-2" />
        </label>
      </div>

      <fieldset className="mt-7">
        <legend className="text-[13px] text-white/50">What you could provide</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {INTERESTS.map((t) => (
            <label key={t} className="cx-chip">
              <input type="checkbox" name="interests" value={t} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-7 block">
        <span className="text-[13px] text-white/50">
          Anything we should know <span className="text-white/30">(optional)</span>
        </span>
        <textarea name="message" rows={5} maxLength={4000} className="cx-field mt-2 resize-y" placeholder="What you have in mind, rough amounts, timing, questions." />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className={`text-[13px] leading-[1.5] ${state === "error" ? "text-[#ff9a9a]" : "text-white/40"}`} role={state === "error" ? "alert" : undefined}>
          {state === "error" ? msg : "We use these details only to reply to you."}
        </p>
        <button type="submit" disabled={state === "busy"} className="cx-btn cx-btn-solid h-[52px] w-full px-8 disabled:opacity-60 sm:w-auto">
          {state === "busy" ? "Sending" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
