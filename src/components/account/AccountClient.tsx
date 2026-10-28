// src/components/account/AccountClient.tsx
//
// The parts of the account pages that act on the signed-in user: copying
// an id, sending a verification email, the overview header.
"use client";

import { useState } from "react";
import { sendEmailVerification } from "firebase/auth";
import { Facts, Feedback, Mono, PageTitle, Row, TextButton } from "./AccountKit";
import { displayName, formatMonth, shortId, signInMethods, useAccountUser } from "../../lib/account";

export function CopyText({ text, label = "Copy" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <TextButton
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {
          /* clipboard blocked */
        }
      }}
    >
      {done ? "Copied" : label}
    </TextButton>
  );
}

/** Sends Firebase's verification email to the signed-in address. */
export function VerifyEmailAction() {
  const user = useAccountUser();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  if (!user || user.emailVerified) return null;
  return (
    <div>
      <TextButton
        disabled={state === "sending" || state === "sent"}
        onClick={async () => {
          setState("sending");
          try {
            await sendEmailVerification(user);
            setState("sent");
          } catch {
            setState("error");
          }
        }}
      >
        {state === "sending" ? "Sending…" : "Send verification email"}
      </TextButton>
      {state === "sent" && <Feedback>Sent to {user.email}. The link expires after a while, so use it soon.</Feedback>}
      {state === "error" && <Feedback tone="error">That did not send. Try again in a minute.</Feedback>}
    </div>
  );
}

export function OverviewHeader() {
  const user = useAccountUser();
  const methods = signInMethods(user);
  const since = formatMonth(user?.metadata?.creationTime);
  return (
    <>
      <PageTitle title={displayName(user)} sub={since ? `Member since ${since}.` : undefined} />
      <Facts
        items={[
          { label: "Plan", value: "Free" },
          { label: "Signs in with", value: methods.join(", ") || "Not known" },
          { label: "Email", value: user?.emailVerified ? "Verified" : "Not verified" },
          { label: "Account ID", value: <Mono>{shortId(user?.uid)}</Mono> },
        ]}
      />
      {user && !user.emailVerified && (
        <div className="mt-2">
          <Row
            label="Email address"
            value={user.email}
            note="Not verified yet. Verifying it means you can recover the account if you lose your sign-in."
            action={<VerifyEmailAction />}
          />
        </div>
      )}
    </>
  );
}
