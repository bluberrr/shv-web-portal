// src/app/(marketing)/company/ethics-safety/page.tsx
// The old ethics page is replaced by the AI safety framework.
import { permanentRedirect } from "next/navigation";

export default function EthicsSafetyPage() {
  permanentRedirect("/legal/ai-safety-framework");
}
