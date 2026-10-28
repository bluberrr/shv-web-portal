// app/(dashboard)/developer-console/page.tsx: moved into the account area.
import { permanentRedirect } from "next/navigation";
export default function OldDeveloperConsole() {
  permanentRedirect("/dashboard/api");
}
