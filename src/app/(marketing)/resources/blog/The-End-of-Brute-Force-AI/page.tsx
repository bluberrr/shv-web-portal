// app/(marketing)/resources/blog/The-End-of-Brute-Force-AI/page.tsx
//
// The essay used to live here as a hand-built page. It is now an ordinary
// notebook post (content/notebook.ts) at the lowercase address below, so it
// is server-rendered and previews properly. This keeps every old link, and
// the search ranking it earned, pointing at the new one.
//
// Replace your old page.tsx in this folder with this file, and delete the
// old BlogClient component that sat next to it.
import { permanentRedirect } from "next/navigation";

export default function OldBruteForceUrl() {
  permanentRedirect("/resources/blog/the-end-of-brute-force-ai");
}
