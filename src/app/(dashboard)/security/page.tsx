// app/(dashboard)/security/page.tsx: moved into the account area.
import { permanentRedirect } from "next/navigation";

export default function Moved() {
  permanentRedirect("/dashboard/security");
}
