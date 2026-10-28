// app/(dashboard)/dashboard/security/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { sendPasswordResetEmail, signOut } from "firebase/auth";
import { Feedback, PageTitle, Row, Section, Soon, TextButton, TextLink } from "../../../../components/account/AccountKit";
import { VerifyEmailAction } from "../../../../components/account/AccountClient";
import { CONTACT } from "../../../../content/account";
import { formatDateTime, hasPassword, signInMethods, useAccountUser } from "../../../../lib/account";
import { getFirebaseAuth } from "../../../../lib/firebase/client";

export default function SecurityPage() {
  const user = useAccountUser();
  const router = useRouter();
  const [reset, setReset] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const methods = signInMethods(user);
  const google = methods.includes("Google");

  async function sendReset() {
    if (!user?.email) return;
    setReset("sending");
    try {
      await sendPasswordResetEmail(getFirebaseAuth(), user.email);
      setReset("sent");
    } catch {
      setReset("error");
    }
  }

  return (
    <>
      <PageTitle title="Sign-in and security" sub="How you sign in, and what to do if something looks wrong." />

      <Section title="Signing in">
        <Row label="Method" value={methods.join(", ") || "Not known"} note={google ? "Your Google account handles your password and two-step verification." : undefined} />
        <Row
          label="Email"
          value={user?.email}
          note={user?.emailVerified ? "Verified" : "Not verified"}
          action={<VerifyEmailAction />}
        />
        {hasPassword(user) && (
          <Row
            label="Password"
            value="Set"
            note={
              reset === "sent" ? (
                <Feedback>We sent a reset link to {user?.email}.</Feedback>
              ) : reset === "error" ? (
                <Feedback tone="error">That did not send. Try again in a minute.</Feedback>
              ) : undefined
            }
            action={
              <TextButton onClick={sendReset} disabled={reset === "sending" || reset === "sent"}>
                {reset === "sending" ? "Sending…" : "Change password"}
              </TextButton>
            }
          />
        )}
        <Row label="Two-step verification" value={<span className="text-neutral-400">Off</span>} action={<Soon />} />
      </Section>

      <Section title="Activity">
        <Row label="Last sign-in" value={formatDateTime(user?.metadata?.lastSignInTime)} />
        <Row label="Signed-in devices" value={<span className="text-neutral-400">Not shown yet</span>} action={<Soon />} />
        <Row
          label="This device"
          value="Signed in"
          action={
            <TextButton
              onClick={async () => {
                await signOut(getFirebaseAuth());
                router.push("/");
              }}
            >
              Sign out
            </TextButton>
          }
        />
      </Section>

      <Section title="If something looks wrong">
        <Row
          label="Report"
          value="Sign-ins you do not recognise, or anything else that looks like misuse."
          action={<TextLink href={`mailto:${CONTACT.security}?subject=Possible%20account%20misuse`}>Email security</TextLink>}
        />
      </Section>
    </>
  );
}
