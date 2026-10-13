// src/lib/mascot.ts
//
// Where Arena's pixel-art cat lives. Arena already serves each pose at
// arena.shvgroups.com/mascot/<pose>.png, so the site uses those files and
// there is one copy of the art. To host them here instead, copy the PNGs to
// public/media/arena/ and set MASCOT_BASE to "/media/arena".
import type { MascotPose } from "../content/notebook";

export const MASCOT_BASE = "https://arena.shvgroups.com/mascot";

export function mascotSrc(pose: MascotPose) {
  return `${MASCOT_BASE}/${pose}.png`;
}
