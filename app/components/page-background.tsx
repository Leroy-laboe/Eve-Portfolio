"use client";

import { FloatingDecorations, StarBackground } from "./hero";

/** Même arrière-plan décoratif que la page d’accueil : étoiles filigranes + symboles discrets */
export function HomePageBackground() {
  return (
    <>
      <StarBackground />
      <FloatingDecorations />
    </>
  );
}
