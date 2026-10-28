// app/(dashboard)/dashboard/profile/page.tsx
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { updateProfile } from "firebase/auth";
import { Feedback, Mono, PageTitle, Row, Section, Soon, TextButton, TextLink } from "../../../../components/account/AccountKit";
import { CopyText } from "../../../../components/account/AccountClient";
import { CONTACT } from "../../../../content/account";
import { formatDay, useAccountUser } from "../../../../lib/account";

export default function ProfilePage() {
  const user = useAccountUser();
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");

  useEffect(() => setName(user?.displayName ?? ""), [user]);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setState("saving");
    try {
      await updateProfile(user, { displayName: name.trim() });
      await user.reload();
      setState("saved");
      setEditing(false);
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <PageTitle title="Profile" sub="How you appear across SHV Groups products." />

      <Section title="Details">
        <Row
          label="Name"
          value={
            editing ? (
              <form onSubmit={save} className="flex flex-wrap items-center gap-4">
                <label htmlFor="name" className="sr-only">
                  Name
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                  maxLength={80}
                  className="w-full max-w-[320px] border-b border-black/[0.2] bg-transparent py-1 text-[16px] text-neutral-950 outline-none focus:border-[#4436e8]"
                />
                <TextButton type="submit" disabled={state === "saving" || !name.trim()}>
                  {state === "saving" ? "Saving…" : "Save"}
                </TextButton>
                <TextButton onClick={() => { setEditing(false); setName(user?.displayName ?? ""); }}>Cancel</TextButton>
              </form>
            ) : (
              user?.displayName || <span className="text-neutral-400">Not set</span>
            )
          }
          note={
            state === "saved" ? (
              <Feedback>Saved.</Feedback>
            ) : state === "error" ? (
              <Feedback tone="error">That did not save. Try again.</Feedback>
            ) : undefined
          }
          action={!editing && <TextButton onClick={() => { setEditing(true); setState("idle"); }}>Edit</TextButton>}
        />
        <Row
          label="Email"
          value={user?.email}
          note="Used to sign in and for anything important about your account."
          action={<TextLink href={`mailto:${CONTACT.general}?subject=Change%20my%20account%20email`}>Ask to change</TextLink>}
        />
        <Row
          label="Photo"
          value={
            user?.photoURL ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.photoURL} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            ) : (
              <span className="text-neutral-400">None</span>
            )
          }
          note={user?.photoURL ? "From your sign-in provider." : undefined}
          action={<Soon />}
        />
      </Section>

      <Section title="Account" description="Support may ask for your account ID to find your account.">
        <Row label="Account ID" value={<Mono>{user?.uid}</Mono>} action={user?.uid ? <CopyText text={user.uid} /> : null} />
        <Row label="Created" value={formatDay(user?.metadata?.creationTime)} />
        <Row label="Organisation" value={<span className="text-neutral-400">None</span>} action={<Soon />} />
      </Section>
    </>
  );
}
