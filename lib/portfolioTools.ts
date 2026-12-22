/** Niveau affiché sous chaque outil dans l’onglet Portfolio → Tools. */
export type ToolProficiency = "beginner" | "intermediate" | "advanced";

export const TOOL_PROFICIENCY_LABEL: Record<ToolProficiency, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export type PortfolioTool = {
  title: string;
  image: string;
  proficiency: ToolProficiency;
};

/** Ajuste les `proficiency` ici. Repère interne (sur 10) → catégorie : 9–10 advanced, 7–8 intermediate, ≤6 beginner. */
export const portfolioTools: PortfolioTool[] = [
  { title: "Photoshop", image: "/tools/photoshop-svgrepo-com.svg", proficiency: "advanced" }, // 9/10
  { title: "Lightroom", image: "/tools/lightroom-svgrepo-com.svg", proficiency: "advanced" }, // 9/10
  { title: "Premiere Pro", image: "/tools/adobe-premiere-svgrepo-com.svg", proficiency: "intermediate" }, // 7/10
  { title: "Audition", image: "/tools/audition-svgrepo-com.svg", proficiency: "intermediate" }, // 8/10
  { title: "CapCut", image: "/tools/capcut-svgrepo-com.svg", proficiency: "advanced" }, // 10/10
  { title: "Canva", image: "/tools/canva-svgrepo-com.svg", proficiency: "advanced" }, // 10/10
];
