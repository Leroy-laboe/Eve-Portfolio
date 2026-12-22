"use client";

import type { ReactNode } from "react";
import { YellowDotCursor } from "@/app/components/yellow-dot-cursor";
import { HomePageBackground } from "@/app/components/page-background";

export function ProjectsShell({ children }: { children: ReactNode }) {
  return (
    <div id="projects-root" className="relative min-h-screen">
      <HomePageBackground />
      <YellowDotCursor active />
      <div className="relative z-10 min-h-screen">{children}</div>
    </div>
  );
}
