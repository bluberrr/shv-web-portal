// src/components/navigation/MegaMenu.tsx
"use client";

import Link from "next/link";
import type { NavGroup } from "./navData";

type Props = {
  groups: NavGroup[];
  active: string | null;
  onClose: () => void;
  onKeepOpen: () => void;
};

export function MegaMenu({ groups, active, onClose, onKeepOpen }: Props) {
  const group = groups.find((g) => g.label === active);
  if (!group) return null;

  return (
    <div
      // keyed so the panel re-mounts and clears from blur when you move
      // between top-level items — same motion idea as the rest of the site
      key={group.label}
      onMouseEnter={onKeepOpen}
      className="shv-clear absolute left-0 right-0 top-[calc(100%+10px)] z-50 hidden md:block"
    >
      <div className="overflow-hidden rounded-[28px] border border-neutral-200 bg-white/85 p-8 shadow-[0_40px_90px_-40px_rgba(15,23,42,0.38)] backdrop-blur-xl">
        <div
          className={[
            "grid gap-10",
            group.feature ? "lg:grid-cols-[1fr_1fr_0.9fr]" : "lg:grid-cols-2",
          ].join(" ")}
        >
          {group.columns.map((col) => (
            <div key={col.heading}>
              <p className="mb-4 text-[13px] text-neutral-400">{col.heading}</p>
              <ul className="flex flex-col gap-0.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="-mx-3 block rounded-[14px] px-3 py-2.5 transition-colors duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)] hover:bg-[#f4f4f8]"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-[15px] font-medium text-neutral-950">
                          {link.label}
                        </span>
                        {link.tag && (
                          <span className="rounded-full bg-black/[0.055] px-2 py-0.5 text-[11.5px] text-neutral-500">
                            {link.tag}
                          </span>
                        )}
                      </span>
                      {link.note && (
                        <span className="mt-0.5 block text-[13.5px] leading-snug text-neutral-500">
                          {link.note}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {group.feature && (
            <Link
              href={group.feature.href}
              onClick={onClose}
              className="group flex flex-col justify-between rounded-[20px] bg-[#f4f4f8] p-6 transition-colors duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)] hover:bg-[#ececf4]"
            >
              <div>
                <span className="text-[17px] font-medium tracking-[-0.02em] text-neutral-950">
                  {group.feature.title}
                </span>
                <p className="mt-2 text-[14px] leading-snug text-neutral-600">
                  {group.feature.body}
                </p>
              </div>
              <span className="mt-6 inline-block pb-1 text-[14px] text-neutral-700 shadow-[inset_0_-1px_0_rgba(11,11,18,.16)]">
                {group.feature.cta}
              </span>
            </Link>
          )}
        </div>

        <div className="mt-8 border-t border-neutral-200 pt-5">
          <Link
            href={group.href}
            onClick={onClose}
            className="text-[14px] text-neutral-500 transition-colors hover:text-neutral-950"
          >
            Everything in {group.label}
          </Link>
        </div>
      </div>
    </div>
  );
}