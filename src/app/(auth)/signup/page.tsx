"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { signUpWithEmail } from "../../../lib/firebase/auth";

export default function SignupPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    try {
      // 1. Create the account in Firebase
      await signUpWithEmail(name, email, password);
      
      // 2. Silently trigger the automated welcome email in the background
      // We don't await this so the user gets instantly redirected without waiting!
      fetch("/api/auth/welcome", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      }).catch((err) => {
        console.error("[SHV] Failed to dispatch welcome email:", err);
      });

      // 3. Send them straight to the command center
      router.push("/dashboard");
    } catch (err) {
      console.error("[SHV] Signup error:", err);
      setError(
        "We couldn't create your account. Try again, or use a different email."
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
              Create your SHV account.
            </h1>
            <p className="text-sm text-neutral-600">
              One account for the dashboard, developer console, and Utopian
              Space.
            </p>
          </div>

          <div className="card-base p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  required
                  className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 transition-colors"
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
                  required
                  autoComplete="email"
                  className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 transition-colors"
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="password"
                  className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="new-password"
                  minLength={8}
                  className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900 transition-colors"
                  placeholder="At least 8 characters"
                />
              </div>

              {error && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-neutral-800 disabled:opacity-60"
              >
                {isSubmitting ? "Creating account…" : "Sign up"}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-neutral-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}