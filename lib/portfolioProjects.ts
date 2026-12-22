export type PortfolioProject = {
  slug: string;
  title: string;
  image: string;
  tagline: string;
  description: string;
  demoTitle: string;
  /** Lien prototype / iframe / page interne (`/chemin`). Si absent ou `#`, le bouton ne navigation pas jusqu’à configuration. */
  demoUrl?: string;
  /** Puces affichées sous « What was my responsibility ». */
  responsibilities: string[];
  timeline: string;
  tools: string[];
  features: string[];
  outcomes: string[];
};

/** Une image projet sans fichier dans `public/projectImages` conserve un visuel placeholder. */
const ADVERTISING_PLACEHOLDER_IMAGE = "/project%20(3).png";

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "broadcast-journalism-project",
    title: "Broadcast Journalism Project",
    image: "/projectImages/Broadcast%20journalism%20project.jpeg",
    tagline:
      "A structured news production exercise built around real issues—researching angles, scripting segments, coordinating interviews, and presenting stories with broadcast discipline. The focus stays on ethical framing, clarity under deadline, and techniques that carry from classroom exercises into newsroom habits.",
    description:
      "A structured news production project focusing on current issues, interviews, scripting, and broadcast storytelling techniques.",
    demoTitle: "Broadcast package preview",
    responsibilities: [
      "Reporter and scriptwriter.",
      "Research and interview coordination.",
      "On-camera presentation and storytelling.",
    ],
    timeline: "Multi-week news production cycle",
    tools: ["Adobe Premiere Pro", "Adobe Audition", "Canva"],
    features: ["Interview-led reporting", "Scripted segments", "News-style pacing and presentation"],
    outcomes: ["Sharper broadcast storytelling skills", "Interview-to-edit workflow", "Ethical news framing"],
  },
  {
    slug: "short-film-are-you-okay",
    title: "Short Film – Are You Okay?",
    image: "/projectImages/Short_film_are_you_okay.jpeg",
    tagline:
      "A narrative short film that follows a university student navigating mental health, grief, and the uneven path toward emotional recovery after personal loss. The story lingers on quiet moments as much as confrontation—internal struggles made visible through pacing, dialogue, and scenes shaped together by the production team.",
    description:
      "A narrative short film exploring mental health, grief, and emotional recovery of a university student coping with personal loss and internal struggles.",
    demoTitle: "Short film narrative preview",
    demoUrl: "https://drive.google.com/drive/folders/15uhOsBM0Z8gK62nWA-UWOUoyV9MfBvkf",
    responsibilities: [
      "Scriptwriter and production team member.",
      "Story development and scene planning.",
      "On-set coordination alongside cast and crew.",
    ],
    timeline: "Semester-long narrative production",
    tools: ["Adobe Premiere Pro", "Adobe Audition", "CapCut", "Canva"],
    features: ["Character-driven storytelling", "Structured narrative beats", "Sensitive tone around grief and recovery"],
    outcomes: ["Completed short film narrative", "Hands-on script-to-set workflow", "Collaborative production experience"],
  },
  {
    slug: "raya-photoshoot-project",
    title: "Raya Photoshoot Project",
    image: "/projectImages/Raya%20Photoshoot%20Project.jpeg",
    tagline:
      "A festive-themed photography brief centered on Raya—balancing styling, composition, and narrative cues so images feel celebratory yet intentional. Planning and creative direction shaped each setup before execution behind the lens.",
    description:
      "A creative photography project capturing festive Raya themes while enhancing visual storytelling, styling, and composition skills.",
    demoTitle: "Photoshoot gallery preview",
    responsibilities: [
      "Planning and creative direction.",
      "Photography execution on set.",
      "Collaboration on styling and composition.",
    ],
    timeline: "Focused creative shoot window",
    tools: ["Adobe Photoshop", "Adobe Lightroom", "Canva"],
    features: ["Thematic styling", "Composition exercises", "Festive visual storytelling"],
    outcomes: ["Stronger photographic composition", "Retouch and grading workflow", "Campaign-ready visuals"],
  },
  {
    slug: "radio-program-voices-of-aiu",
    title: "Radio Program – Voices of AIU",
    image: "/projectImages/Radio%20Project%20voices%20of%20AIU.jpeg",
    tagline:
      "A student-led radio show rooted in campus life—conversation, storytelling, and cultural exchange broadcast with warmth and curiosity. Segments blend preparation with spontaneity so listeners hear both structure and genuine voices from the university community.",
    description:
      "A student-led radio show featuring discussions, storytelling, and cultural exchange within the university community.",
    demoTitle: "Radio episode highlights",
    responsibilities: [
      "Co-host and content creator.",
      "Scripting and presenting episodes.",
      "Engaging live and studio audiences.",
    ],
    timeline: "Ongoing semester programming",
    tools: ["Adobe Audition", "Canva"],
    features: ["Live and recorded segments", "Discussion-driven format", "Campus-focused storytelling"],
    outcomes: ["Stronger spoken presentation skills", "Radio workflow familiarity", "Community-facing media output"],
  },
  {
    slug: "mangrove-documentary-kedah-legacy",
    title: "Mangrove Documentary – The Reviving Kedah Mangrove Legacy",
    image:
      "/projectImages/Mangrove%20Documentary%20%E2%80%93%20The%20Reviving%20Kedah%20Mangrove%20Legacy.jpeg",
    tagline:
      "A documentary production connecting mangrove conservation, sustainability, and climate awareness through research-informed visuals and narration. The work balances environmental facts with human stakes—storytelling that invites audiences to understand why restoring ecosystems matters locally and beyond.",
    description:
      "A documentary highlighting mangrove conservation, sustainability, and climate awareness through visual storytelling and research-based production.",
    demoTitle: "Documentary excerpt",
    demoUrl: "https://drive.google.com/file/d/1BuYsmgip2-jSqK88h_1h379RaoUJ3EaI/view",
    responsibilities: [
      "Research support for environmental storytelling.",
      "Scripting assistance.",
      "Voice-over development aligned with the narrative.",
    ],
    timeline: "Research-to-edit documentary sprint",
    tools: ["Adobe Premiere Pro", "Adobe Audition", "Adobe Photoshop", "Canva"],
    features: ["Research-grounded narration", "Environmental themes", "Visual storytelling for advocacy"],
    outcomes: ["Clearer conservation messaging", "Cross-tool post-production practice", "Science-to-story translation"],
  },
  {
    slug: "google-docs-workshop",
    title: "Google Docs Workshop",
    image: "/projectImages/Google%20Docs%20Workshop.jpeg",
    tagline:
      "A digital literacy workshop focused on collaborative writing—structuring documents, commenting with clarity, and formatting so teams can revise without friction. Sessions emphasized real workflows students reuse for coursework and media paperwork alike.",
    description:
      "A digital skills workshop focused on collaborative writing, document formatting, and effective content development using online tools.",
    demoTitle: "Workshop materials preview",
    responsibilities: [
      "Workshop instructor.",
      "Sessions on collaboration and structured document creation.",
      "Editing practices tailored to shared documents.",
    ],
    timeline: "Multi-session workshop",
    tools: ["Google Docs", "Canva"],
    features: ["Collaborative commenting", "Template-ready formatting", "Revision hygiene"],
    outcomes: ["Faster group drafting", "Cleaner institutional documents", "Transferable digital habits"],
  },
  {
    slug: "editing-room-orientation",
    title: "Editing Room Orientation",
    image: "/projectImages/Editing%20room%20Orientation.jpeg",
    tagline:
      "A practical orientation session introducing editing suites, facility etiquette, and baseline post-production workflows. Participants moved from unfamiliar consoles toward repeatable habits—media management, timelines, and listening critically before exporting.",
    description:
      "A practical training session introducing editing facilities, workflows, and post-production basics for media production.",
    demoTitle: "Orientation session overview",
    responsibilities: [
      "Instructor for editing facility orientation.",
      "Guidance through editing tools and workspace etiquette.",
      "Introduction to fundamental post-production techniques.",
    ],
    timeline: "Single-session intensive orientation",
    tools: ["Adobe Premiere Pro", "Adobe Audition", "Canva"],
    features: ["Facility walkthrough", "Hands-on workflow demos", "Export and backup basics"],
    outcomes: ["Confident room usage", "Shared vocabulary for editing teams", "Safer media-handling habits"],
  },
  {
    slug: "multi-camera-production-convocation",
    title: "Multi-Camera Production (MCP) – Convocation Project",
    image:
      "/projectImages/Multi%20Camera%20Production(MCP)%20-%20Convocation%20Project.jpeg",
    tagline:
      "Live multi-camera coverage of a university convocation—timing, coordination, and broadcast standards under real event pressure. Audio responsibilities anchored clarity for speeches and procession cues so the mix translated cleanly for viewers.",
    description:
      "A live event production covering university convocation using multi-camera setups, emphasizing coordination, timing, and broadcast standards.",
    demoTitle: "Live production recap",
    responsibilities: [
      "Audio team member for MCP convocation coverage.",
      "Managing sound levels during live segments.",
      "Monitoring audio quality for broadcast clarity.",
    ],
    timeline: "Live event broadcast day",
    tools: ["Adobe Audition", "Live audio mixing systems"],
    features: ["Live event discipline", "Multi-camera synchronization context", "Speech-forward audio mixing"],
    outcomes: ["Live audio confidence", "Broadcast teamwork experience", "Clean reinforcement under pressure"],
  },
  {
    slug: "advertising-video-fooyo-coca-cola",
    title: "Advertising Video Projects (Fooyo & Coca-Cola)",
    image: ADVERTISING_PLACEHOLDER_IMAGE,
    tagline:
      "Creative advertising shorts aimed at student audiences—pairing recognizable brands with youthful storytelling and crisp messaging. Work spanned concept framing through production planning so promotional spots stayed persuasive without losing authenticity.",
    description:
      "Creative advertising projects producing promotional videos targeting students through storytelling and visual marketing.",
    demoTitle: "Advertising spot preview",
    responsibilities: [
      "Scriptwriter and creative contributor.",
      "Concept development and messaging.",
      "Production planning alongside the team.",
    ],
    timeline: "Campaign-style production sprint",
    tools: ["CapCut", "Adobe Premiere Pro", "Canva"],
    features: ["Brand-aware storytelling", "Student-facing messaging", "Promotional pacing"],
    outcomes: ["Portfolio-ready ads", "Tighter brief-to-script loops", "Cross-tool editing agility"],
  },
];
