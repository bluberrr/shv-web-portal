// app/(dashboard)/billing/page.tsx: moved into the account area.
import { permanentRedirect } from "next/navigation";
export default function OldBilling() {
  permanentRedirect("/dashboard/billing");
}
