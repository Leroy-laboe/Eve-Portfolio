/** Niveau affiché sous chaque outil dans l’onglet Portfolio → Tools. */
export type ToolProficiency = "beginner" | "intermediate" | "advanced";

export const TOOL_PROFICIENCY_LABEL: Record<ToolProficiency, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export type ToolGroup = "creative" | "google";

export const TOOL_GROUP_LABEL: Record<ToolGroup, string> = {
  creative: "Creative Tools",
  google: "Google Workspace",
};

export type PortfolioTool = {
  title: string;
  group: ToolGroup;
  image: string;
  proficiency: ToolProficiency;
};

/** Ajuste les `proficiency` ici. Repère interne (sur 10) → catégorie : 9–10 advanced, 7–8 intermediate, ≤6 beginner. */
export const portfolioTools: PortfolioTool[] = [
  { title: "Photoshop", group: "creative", image: "/tools/photoshop-svgrepo-com.svg", proficiency: "advanced" }, // 9/10
  { title: "Lightroom", group: "creative", image: "/tools/lightroom-svgrepo-com.svg", proficiency: "advanced" }, // 9/10
  { title: "Premiere Pro", group: "creative", image: "/tools/adobe-premiere-svgrepo-com.svg", proficiency: "intermediate" }, // 7/10
  { title: "Audition", group: "creative", image: "/tools/audition-svgrepo-com.svg", proficiency: "intermediate" }, // 8/10
  { title: "CapCut", group: "creative", image: "/tools/capcut-svgrepo-com.svg", proficiency: "advanced" }, // 10/10
  { title: "Canva", group: "creative", image: "/tools/canva-svgrepo-com.svg", proficiency: "advanced" }, // 10/10
  { title: "Apps Script", group: "google", image: "/tools/google-apps-script.svg", proficiency: "advanced" },
  { title: "Gemini App", group: "google", image: "/tools/gemini.svg", proficiency: "advanced" },
  { title: "Gmail", group: "google", image: "/tools/google-gmail.svg", proficiency: "advanced" },
  { title: "Google Calendar", group: "google", image: "/tools/google-calendar.svg", proficiency: "advanced" },
  { title: "Google Chat", group: "google", image: "/tools/google-chat.svg", proficiency: "advanced" },
  { title: "Google Contacts", group: "google", image: "/tools/google-contacts.svg", proficiency: "advanced" },
  { title: "Google Docs", group: "google", image: "/tools/google-docs.svg", proficiency: "advanced" },
  { title: "Google Drive", group: "google", image: "/tools/google-drive.svg", proficiency: "advanced" },
  { title: "Google Forms", group: "google", image: "/tools/google-forms.svg", proficiency: "advanced" },
  { title: "Google Meet", group: "google", image: "/tools/google-meet.svg", proficiency: "advanced" },
  { title: "Google Sheets", group: "google", image: "/tools/google-sheets.svg", proficiency: "advanced" },
  { title: "Google Sites", group: "google", image: "/tools/google-sites.svg", proficiency: "advanced" },
  { title: "Google Slides", group: "google", image: "/tools/google-slides.svg", proficiency: "advanced" },
  { title: "Gemini Notebook", group: "google", image: "/tools/gemini-notebook.png", proficiency: "advanced" },
];
