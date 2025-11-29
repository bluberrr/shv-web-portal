"use client";

import { FormEvent, useState } from "react";
import { AuthGuard } from "../../../lib/auth-guard";
// later you can import useAuth and prefill from real user

export default function AccountProfilePage() {
  const [isSaving, setIsSaving] = useState(false);

  const mockUser = {
    name: "SHV Member",
    email: "member@example.com",
  };

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSaving(true);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "");

    console.log("Saving profile", { name });

    setTimeout(() => setIsSaving(false), 600);
  }

  return (
    <AuthGuard>
      <section className="section">
        <div className="container max-w-2xl space-y-6">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Account
            </p>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Profile.
            </h1>
            <p className="text-sm text-neutral-700">
              Update your basic account information. This is tied to your SHV
              identity across products.
            </p>
          </header>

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
                  defaultValue={mockUser.name}
                  className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm outline-none focus:border-neutral-900"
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
                  defaultValue={mockUser.email}
                  disabled
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-500 outline-none"
                />
                <p className="text-[0.7rem] text-neutral-500">
                  Email is used for sign-in and security; change requests can be
                  handled via support.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center justify-center rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
              >
                {isSaving ? "Saving…" : "Save changes"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </AuthGuard>
  );
}
