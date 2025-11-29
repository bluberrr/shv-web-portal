// components/auth/AuthForm.tsx
"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { TextArea } from "../../components/ui/TextArea";

type AuthMode = "login" | "signup" | "forgot-password";

type AuthFormProps = {
  mode: AuthMode;
  onSubmit?: (data: Record<string, string>) => Promise<void> | void;
};

export function AuthForm({ mode, onSubmit }: AuthFormProps) {
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = String(value);
    });

    if (onSubmit) {
      await onSubmit(data);
    }
  }

  const isLogin = mode === "login";
  const isSignup = mode === "signup";
  const isForgot = mode === "forgot-password";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {isSignup && (
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
          >
            Name
          </label>
          <Input id="name" name="name" placeholder="Your full name" required />
        </div>
      )}

      {(isLogin || isSignup || isForgot) && (
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
          >
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
      )}

      {(isLogin || isSignup) && (
        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
          >
            Password
          </label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={isLogin ? "current-password" : "new-password"}
            placeholder={isSignup ? "At least 8 characters" : "••••••••"}
            minLength={isSignup ? 8 : undefined}
            required
          />
        </div>
      )}

      {isSignup && (
        <div className="space-y-1.5">
          <label
            htmlFor="context"
            className="text-xs font-medium uppercase tracking-[0.16em] text-neutral-600"
          >
            What do you want to build?
          </label>
          <TextArea
            id="context"
            name="context"
            rows={3}
            placeholder="Optional, but helpful context for SHV."
          />
        </div>
      )}

      <Button type="submit" className="w-full">
        {isLogin && "Log in"}
        {isSignup && "Sign up"}
        {isForgot && "Send reset link"}
      </Button>

      {isLogin && (
        <p className="mt-2 text-center text-xs text-neutral-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Sign up
          </Link>
        </p>
      )}

      {isSignup && (
        <p className="mt-2 text-center text-xs text-neutral-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Log in
          </Link>
        </p>
      )}

      {isForgot && (
        <p className="mt-2 text-center text-xs text-neutral-600">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-medium text-neutral-900 underline-offset-4 hover:underline"
          >
            Back to login
          </Link>
        </p>
      )}
    </form>
  );
}
