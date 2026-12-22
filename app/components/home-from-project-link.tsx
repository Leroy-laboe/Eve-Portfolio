"use client";

import Link from "next/link";
import { setSkipOpeningIntroFromProject } from "@/lib/skipOpeningIntro";

const linkClass =
  "group relative isolate inline-flex items-center gap-2 px-5 py-[10px] font-[family-name:var(--font-noto)] text-[13px] font-semibold uppercase tracking-[0.14em] text-stone-900 transition-transform duration-200 hover:translate-x-[1px]";

export function HomeFromProjectLink({ className }: { className?: string }) {
  return (
    <Link href="/#home-root" prefetch className={className ?? linkClass} onClick={() => setSkipOpeningIntroFromProject()}>
      <span
        aria-hidden
        className="absolute inset-[-3px] -z-10 bg-[#DBB591]/90 transition-[transform] duration-200 group-hover:scale-[1.02] group-hover:bg-[#d4a878]"
        style={{
          clipPath: "polygon(4% 20%, 97% 8%, 98% 80%, 6% 92%)",
          border: "1px solid rgba(120,90,60,0.4)",
          boxShadow: "inset 0 1px 0 rgba(255,252,246,0.4), 0 14px 30px rgba(80,52,22,0.16)",
        }}
      />
      <svg
        className="relative h-[1.1em] w-[1.1em] shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M3 10.5 12 4l9 6.5" />
        <path d="M19 10v10H5V10" />
      </svg>
      <span className="relative">Home</span>
    </Link>
  );
}
