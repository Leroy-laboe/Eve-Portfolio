"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { setSkipOpeningIntroFromProject } from "@/lib/skipOpeningIntro";

type BackToPortfolioLinkProps = {
  className?: string;
  children: ReactNode;
};

export function BackToPortfolioLink({ className, children }: BackToPortfolioLinkProps) {
  return (
    <Link
      href="/#portfolio"
      prefetch
      className={className}
      onClick={setSkipOpeningIntroFromProject}
    >
      {children}
    </Link>
  );
}
