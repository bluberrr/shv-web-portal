// app/(dashboard)/dashboard/data/page.tsx
//
// The rights the Privacy Policy gives every user (access, correction,
// erasure, grievance), with a way to use each one today. Requests go to the
// Grievance Officer by email until self-service tools exist.
"use client";

import { PageTitle, Row, Section, Soon, TextLink } from "../../../../components/account/AccountKit";
import { CONTACT } from "../../../../content/account";
import { useAccountUser } from "../../../../lib/account";

function mail(subject: string, uid?: string, email?: string | null) {
  const body = `Account ID: ${uid ?? ""}\nAccount email: ${email ?? ""}\n\n`;
  return `mailto:${CONTACT.grievance}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function DataPage() {
  const user = useAccountUser();
  const uid = user?.uid;
  const email = user?.email;

  return (
    <>
      <PageTitle
        title="Your data"
        sub="What we hold about you, and how to get a copy, correct it or delete it. Requests are answered by our Grievance Officer within the times set out in the Privacy Policy."
      />

      <Section title="What we hold">
        <Row label="Account" value="Your name, email address, sign-in method and account ID" />
        <Row label="Activity" value="When the account was created and when it last signed in" />
        <Row label="Payment details" value="None" />
      </Section>

      <Section title="Your rights" description="Self-service tools for these are coming. Until then, an email with your account ID is enough.">
        <Row
          label="Get a copy"
          value="A copy of the personal data linked to this account"
          action={<TextLink href={mail("Request for a copy of my data", uid, email)}>Request by email</TextLink>}
        />
        <Row label="Correct it" value="Change your name on the Profile page, or ask us to correct anything else" action={<TextLink href="/dashboard/profile">Profile</TextLink>} />
        <Row
          label="Delete the account"
          value="Removes the account and the personal data linked to it, except what the law requires us to keep"
          action={<TextLink href={mail("Request to delete my account", uid, email)}>Request by email</TextLink>}
        />
        <Row label="Download in one click" value={<span className="text-neutral-400">Not available yet</span>} action={<Soon />} />
      </Section>

      <Section title="Contact">
        <Row label="Grievance Officer" value={CONTACT.grievanceOfficer} note={CONTACT.grievance} action={<TextLink href={`mailto:${CONTACT.grievance}`}>Email</TextLink>} />
        <Row label="Privacy Policy" value="How we collect, use and protect personal data" action={<TextLink href="/legal/privacy">Read</TextLink>} />
        <Row label="Terms of Use" value="The terms that apply to your account" action={<TextLink href="/legal/terms">Read</TextLink>} />
      </Section>
    </>
  );
}
