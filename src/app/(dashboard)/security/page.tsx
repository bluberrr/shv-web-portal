"use client";

import { FormEvent, useState } from "react";
import { AuthGuard } from "../../../lib/auth-guard";

export default function SecurityPage() {
  const [isSaving, setIsSaving] = useState(false);

  function handleSecuritySubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSaving(true);

    const formData = new FormData(e.currentTarget);
    const twoFactor = formData.get("twoFactor") === "on";

    console.log("Security settings:", { twoFactor });

    setTimeout(() => setIsSaving(false), 600);
  }

  return (
    <AuthGuard>
      <section className="section">
        <div className="container max-w-3xl space-y-6">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Account
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Security.
            </h1>
            <p className="text-sm text-neutral-700">
              Keep your SHV account safe. Strong passwords and additional checks
              are especially important when you have access to powerful systems.
            </p>
          </header>

          <div className="card-base p-6 space-y-4">
            <form onSubmit={handleSecuritySubmit} className="space-y-4">
              <div className="space-y-2">
                <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
                  Two-factor authentication (2FA)
                </h2>
                <p className="text-sm text-neutral-700">
                  Add a second verification step during login. This will be
                  implemented using email or app-based codes.
                </p>
                <label className="mt-2 inline-flex items-center gap-2 text-sm text-neutral-800">
                  <input
                    type="checkbox"
                    name="twoFactor"
                    className="h-3.5 w-3.5 rounded border border-neutral-300"
                  />
                  Enable 2FA for this account
                </label>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
              >
                {isSaving ? "Saving…" : "Save security settings"}
              </button>
            </form>
          </div>

          <div className="card-base p-5 space-y-3">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950">
              Password hygiene
            </h2>
            <p className="text-sm text-neutral-700">
              Use a unique, strong password and avoid sharing your account with
              others. SHV will never ask for your password directly.
            </p>
          </div>
        </div>
      </section>
    </AuthGuard>
  );
}
