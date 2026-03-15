"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { sendPasswordReset } from "../../../lib/firebase/auth";

export default function ForgotPasswordPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setSent(false);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "");

    try {
      await sendPasswordReset(email);
      setSent(true);
    } catch (err) {
      console.error("[SHV] Password reset error:", err);
      setError(
        "We couldn't send a reset link right now. Double-check the email or try again later."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="section">
      <div className="container flex min-h-[70vh] items-center justify-center">
        <div className="w-full max-w-md">
          <div className="mb-6 text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Account
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Reset your password.
            </h1>
            <p className="text-sm text-neutral-600">
              Enter your email and we&apos;ll send a password reset link if an
              account exists.
            </p>
          </div>

          <div className="card-base p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900"
                  placeholder="you@example.com"
                />
              </div>

              {error && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              {sent && !error && (
                <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">
                  If an account exists with that email, a reset link has been
                  sent. didn&apos;t receive it? Check your spam folder or try again in a few minutes.
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
              >
                {isSubmitting ? "Sending…" : "Send reset link"}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-neutral-600">
              Remember your password?{" "}
              <Link
                href="/login"
                className="font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Back to login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
