// app/(dashboard)/dashboard/layout.tsx
//
// Every page under /dashboard: signed-in only, inside the account frame.
// Account pages are private, so search engines are asked not to list them.
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AuthGuard } from "../../../lib/auth-guard";
import { AccountShell } from "../../../components/account/AccountShell";

export const metadata: Metadata = {
  title: { absolute: "Account · SHV Groups" },
  robots: { index: false, follow: false },
};

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <AccountShell>{children}</AccountShell>
    </AuthGuard>
  );
}
