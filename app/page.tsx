"use client";

import React, { useState, useRef, useLayoutEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { formatEmailJsError } from "@/lib/formatEmailJsError";
import { EMAILJS_DEFAULT_TO_EMAIL } from "@/lib/emailJsClientConfig";
import { sendEmailJsTemplate } from "@/lib/sendEmailJsTemplate";
import { siteConfig } from "@/lib/siteConfig";
import { portfolioProjects } from "@/lib/portfolioProjects";
import { portfolioTools, TOOL_GROUP_LABEL, TOOL_PROFICIENCY_LABEL, type ToolProficiency } from "@/lib/portfolioTools";
import { capturedMomentSpreads } from "@/lib/capturedMoments";
import { SKIP_OPENING_INTRO_FROM_PROJECT_KEY } from "@/lib/skipOpeningIntro";
import { renderBold } from "@/lib/renderBold";
import { useTypingEffect, LocalTime, StarBackground, FloatingDecorations, MacFolder, NameBadge } from "./components/hero";
import { DotMatrixBoard } from "./components/dot-matrix";
import { VinylCard } from "./components/vinyl-card";
import { ArrowAnimated, DrawInStars, ScrollRevealText } from "./components/scroll-text";
import { ClickBurst } from "./components/click-burst";
import { NavHeader } from "./components/nav-header";
import { CursorHint } from "./components/cursor-hint";
import { OpeningAnimation } from "./components/opening-animation";
import { YellowDotCursor } from "./components/yellow-dot-cursor";
import { MobileBanner } from "./components/mobile-banner";
import { MobileHero } from "./components/mobile-hero";
import { MediaTicket } from "./components/media-ticket";
import { ProfessionalExperience } from "./components/professional-experience";
import { CapturedMomentsBook } from "./components/captured-moments-book";

const toolProficiencyBadgeClass: Record<ToolProficiency, string> = {
  beginner:
    "bg-stone-200 text-stone-900 ring-2 ring-stone-500/45 shadow-[0_1px_3px_rgba(0,0,0,0.12)]",
  intermediate:
    "bg-[#d4b896] text-[#1e120c] ring-2 ring-[#8b5f3a]/55 shadow-[0_1px_3px_rgba(60,40,26,0.18)]",
  advanced:
    "bg-[#5c3d28] text-[#fff7ed] ring-2 ring-[#3d2618]/85 shadow-[0_1px_4px_rgba(40,24,14,0.35)]",
};

const tabs = siteConfig.sections.map((s) => ({
  id: s.id,
  label: s.title,
}));

/** Intros de section & sous-titres Contact : même échelle Courier (évite les écarts visuels). */
const sectionIntroBodyClass =
  "font-[family-name:var(--font-courier-prime)] text-[16px] leading-relaxed text-stone-600 md:text-[17px] lg:text-[18px]";

/** Interligne un peu plus large (aligné bloc About). */
const sectionIntroBodyLooseClass =
  "font-[family-name:var(--font-courier-prime)] text-[16px] leading-[1.78] text-stone-600 md:text-[17px] lg:text-[18px]";

/* ── Main page ── */
export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const { displayed, done } = useTypingEffect(siteConfig.name, 80);
  const activeSection = siteConfig.sections[activeTab];
  const [showOpening, setShowOpening] = useState(true);
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(SKIP_OPENING_INTRO_FROM_PROJECT_KEY) === "1") {
        sessionStorage.removeItem(SKIP_OPENING_INTRO_FROM_PROJECT_KEY);
        setShowOpening(false);
      }
    } catch {
      /* ignoré */
    }
  }, []);

  const [activePortfolioTab, setActivePortfolioTab] = useState<"projects" | "certificates" | "tools" | "skills">("projects");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactStatus, setContactStatus] = useState("");
  const [contactSent, setContactSent] = useState(false);
  const [isSendingContact, setIsSendingContact] = useState(false);
  const [pageBursts, setPageBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const burstCounter = useRef(0);
  const handlePageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button, iframe")) return;
    const id = burstCounter.current++;
    setPageBursts((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
  };
  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactStatus("Please add your name, email, and message.");
      return;
    }

    setIsSendingContact(true);
    setContactStatus("");
    setContactSent(false);

    try {
      await sendEmailJsTemplate({
        to_email: EMAILJS_DEFAULT_TO_EMAIL,
        subject: "Get in touch",
        title: "Get in touch",
        name: contactName.trim(),
        email: contactEmail.trim(),
        from_name: contactName.trim(),
        from_email: contactEmail.trim(),
        message: contactMessage.trim(),
        request_type: "Contact message",
      });
      setContactSent(true);
      setContactName("");
      setContactEmail("");
      setContactMessage("");
      window.setTimeout(() => {
        setContactSent(false);
      }, 5200);
    } catch (error) {
      console.error("EmailJS contact message failed:", error);
      setContactStatus(formatEmailJsError(error));
    } finally {
      setIsSendingContact(false);
    }
  };

  const portfolioItemsByTab = {
    projects: portfolioProjects.map((project) => ({
      title: project.title,
      href: `/projects/${project.slug}`,
      image: project.image,
    })),
    certificates: [
      { title: "Certificate 01", href: "#", image: "/certificates/certificate1.jpg" },
      { title: "Certificate 02", href: "#", image: "/certificates/certificate2.jpg" },
      { title: "Certificate 03", href: "#", image: "/certificates/certificate7.jpg" },
      { title: "Certificate 04", href: "#", image: "/certificates/certificate8.jpg" },
      { title: "Certificate 05", href: "#", image: "/certificates/certificate5.jpg" },
      { title: "Certificate 06", href: "#", image: "/certificates/certificate6.jpg" },
      { title: "Certificate 07", href: "#", image: "/certificates/certificate3.jpg" },
      { title: "Certificate 08", href: "#", image: "/certificates/certificate4.jpg" },
      { title: "Certificate 09", href: "#", image: "/certificates/certificate9.jpg" },
    ],
    tools: portfolioTools,
    skills: [
      {
        title: "Scriptwriting & Story Development",
        description:
          "Crafting structured narratives for documentaries, short films, and journalism projects.",
      },
      {
        title: "Video Production & Direction",
        description:
          "Leading on-set execution, visual storytelling, and guiding film production toward a clear creative vision.",
      },
      {
        title: "Project Management",
        description: "Coordinating teams, timelines, and deliverables for media and academic productions.",
      },
      {
        title: "Broadcast Journalism",
        description: "Reporting, interviewing, and producing news-style content with ethical storytelling.",
      },
      {
        title: "Copyediting",
        description:
          "Tightening copy for grammar, clarity, tone, and consistency across articles, scripts, captions, and campaign materials.",
      },
      {
        title: "Editing",
        description:
          "Structural and developmental passes on drafts—prioritising factual accuracy, structure, pacing, and a clear authorial voice.",
      },
      {
        title: "Advanced News Writing & Editing",
        description:
          "Strong ledes and nut graphs; clean attribution; fast rewrites under deadline—with attention to fairness, verification, and style.",
      },
      {
        title: "Graphic Design",
        description: "Creating visual materials for campaigns, promotions, and media projects.",
      },
      {
        title: "Public Speaking & Event Hosting",
        description:
          "Hosting events, panels, and university programs with a confident stage presence, including master of ceremonies (MC) work when the format calls for it.",
      },
      {
        title: "Multimedia Editing (Audio/Video)",
        description:
          "Handling editing workflows including sound design, pacing, and post-production.",
      },
      {
        title: "Creative Communication & Media Strategy",
        description:
          "Developing impactful content for awareness campaigns, documentaries, and social projects.",
      },
    ],
  } as const;
  const getPortfolioImage = (item: (typeof portfolioItemsByTab)[keyof typeof portfolioItemsByTab][number]) =>
    "image" in item ? item.image : "/media-hub-fourth.png";
  const openCertificateImageInNewTab = (
    e: React.SyntheticEvent<HTMLElement>,
    item: (typeof portfolioItemsByTab)[keyof typeof portfolioItemsByTab][number]
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const path = getPortfolioImage(item);
    const href = /^https?:\/\//i.test(path)
      ? path
      : new URL(path, window.location.origin).href;
    const link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };
  const openProjectDetails = (
    e: React.SyntheticEvent<HTMLElement>,
    item: { href: string }
  ) => {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = item.href;
  };
  const initialPortfolioItemCount =
    activePortfolioTab === "projects" || activePortfolioTab === "certificates" ? 6 : 3;
  const visiblePortfolioItems =
    activePortfolioTab === "tools" || activePortfolioTab === "skills"
      ? portfolioItemsByTab[activePortfolioTab]
      : portfolioItemsByTab[activePortfolioTab].slice(
          0,
          showMoreProjects ? portfolioItemsByTab[activePortfolioTab].length : initialPortfolioItemCount
        );
  const remainingPortfolioItems =
    activePortfolioTab === "tools" || activePortfolioTab === "skills"
      ? 0
      : Math.max(portfolioItemsByTab[activePortfolioTab].length - initialPortfolioItemCount, 0);
  return (
    <div id="home-root" className="relative overflow-visible" onClick={handlePageClick}>
      {showOpening && <OpeningAnimation onComplete={() => setShowOpening(false)} />}
      <YellowDotCursor active={!showOpening} />
      <div style={{ opacity: showOpening ? 0 : 1 }}><NavHeader /></div>
      <StarBackground />
      {pageBursts.map((b) => (
        <ClickBurst key={b.id} x={b.x} y={b.y} onDone={() => setPageBursts((prev) => prev.filter((p) => p.id !== b.id))} />
      ))}
      {/* Mobile banner — only visible on small screens */}
      {!showOpening && <MobileBanner />}

      {/* Mobile hero — stacked layout for small screens */}
      <MobileHero />

      {/* Hero — full viewport, centered (desktop only) */}
      <CursorHint label="Hover on items" delay={5} duration={5} className="hero-stack-scope relative z-10 overflow-visible">
      <div className="hidden lg:flex min-h-screen items-center justify-center overflow-visible px-4 relative z-10">
      <div className="relative w-[1400px] h-[900px] overflow-visible" style={{ maxWidth: "100vw", transform: "translateX(-25px)" }}>
        <MacFolder />
        <DotMatrixBoard />
        <VinylCard />
        <NameBadge />
        <div
          className="hidden lg:block absolute top-[500px] right-[245px] z-20 hero-entrance cursor-pointer group/camera"
          style={{ animation: "hero-slide-up 0.7s cubic-bezier(0.4,0,0.2,1) 3.55s both" }}
        >
          <img
            src="/camera.png"
            alt="Camera"
            className="w-[310px] rotate-[22deg] camera-idle transition-all duration-500 ease-out group-hover/camera:scale-[1.09] group-hover/camera:-translate-y-3 group-hover/camera:rotate-[17deg] group-hover/camera:drop-shadow-[0_18px_34px_rgba(0,0,0,0.38)]"
            draggable={false}
          />
        </div>
        {/* Ripped paper + ice coffee + plant */}
        <div className="hidden lg:block absolute top-[20px] left-[600px] -translate-x-1/2 z-20 rotate-[-5deg] transition-all duration-300 hover:scale-110 hover:rotate-[1deg] group/paper hero-entrance" style={{ animation: "hero-fade-in 0.7s cubic-bezier(0.4,0,0.2,1) 2.65s both" }}>
          <img
            src="/ripped-paper.png"
            alt="Ripped paper note"
            className="w-[520px] opacity-100 drop-shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-all duration-300"
            draggable={false}
          />
          <div className="absolute top-[50%] left-[55%] -translate-x-1/2 -translate-y-1/2">
            <img src="/ice-coffee.png" alt="Ice coffee" className="w-[85px] drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] hover:coffee-wobble" draggable={false} />
          </div>
          <div className="absolute top-[70%] left-[16%] -translate-x-1/2 -translate-y-1/2">
            <img src="/plant.png" alt="Plant" className="w-[150px] drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] transition-all duration-300 scale-[1.45] rotate-[-5deg] -translate-y-3 hover:drop-shadow-[0_12px_20px_rgba(0,0,0,0.3)] plant-hover" draggable={false} />
          </div>
          <div className="absolute top-1/2 left-[80%] -translate-x-1/2 -translate-y-1/2 group/pencil">
            <img src="/apple-pencil.png" alt="Apple Pencil" className="pencil-img w-[70px] drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] transition-all duration-300 group-hover/pencil:scale-110 group-hover/pencil:-translate-y-2" draggable={false} />
            {/* Hand drawn line that reveals on hover */}
            <div className="absolute -bottom-[6px] left-[0px] w-[90px] h-[12px] pointer-events-none overflow-hidden">
              <img
                src="/hand-drawn-line.svg"
                alt=""
                className="w-full h-full object-contain pencil-line"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Flower vase sticker */}
        <div className="hidden lg:block absolute left-[348px] top-[355px] z-20 group/flower hero-entrance" style={{ animation: "hero-pop 0.7s cubic-bezier(0.4,0,0.2,1) 3.1s both" }}>
          <div className="relative w-[175px] -scale-x-100 rotate-[-6deg] transition-all duration-500 ease-out group-hover/flower:scale-[1.8] group-hover/flower:rotate-[-2deg] group-hover/flower:-translate-y-6 group-hover/flower:z-40" style={{ willChange: "transform" }}>
            <img
              src="/mike.png"
              alt=""
              className="w-full transition-opacity duration-500 ease-out group-hover/flower:opacity-0"
              draggable={false}
            />
            <img
              src="/singlemike%20over.png"
              alt=""
              className="absolute inset-0 w-full opacity-0 transition-opacity duration-500 ease-out group-hover/flower:opacity-100 flower-glitch-target"
              draggable={false}
            />
          </div>
        </div>


        {/* Concert ticket */}
        <div
          className="hidden lg:block absolute right-[80px] top-[100px] z-[35] w-[370px] rotate-[4deg] transition-transform duration-300 ease-out hover:scale-[1.5] hover:rotate-[1deg] group/ticket hero-entrance"
          style={{ willChange: "transform", animation: "hero-fade-in 0.7s cubic-bezier(0.4,0,0.2,1) 3.25s both" }}
        >
          <MediaTicket className="block w-full opacity-95" />
          {/* Scan shimmer effect */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover/ticket:opacity-100">
            <div
              className="absolute top-0 -left-full w-full h-full group-hover/ticket:animate-[ticket-scan_2.2s_ease-in-out_infinite]"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,100,100,0.08) 25%, rgba(255,200,50,0.12) 35%, rgba(100,255,150,0.12) 45%, rgba(255,255,255,0.3) 50%, rgba(100,180,255,0.12) 55%, rgba(200,100,255,0.12) 65%, rgba(255,100,150,0.08) 75%, transparent 100%)",
                filter: "blur(1.5px)",
              }}
            />
          </div>
        </div>

        {/* Image collage */}
        <div
          id="collage-zoom-target"
          className="hidden lg:block absolute right-[-30px] top-[200px] z-[10] rotate-[6deg] transition-transform duration-300 ease-out hover:rotate-[2deg] hover:scale-105 overflow-visible hero-entrance cursor-pointer"
          style={{ willChange: "transform", animation: "hero-fade-in 0.7s cubic-bezier(0.4,0,0.2,1) 3.4s both" }}
        >
          <div className="relative overflow-visible">
            <img
              src="/new-image-collage.jpg"
              alt="Photo collage"
              className="relative z-10 w-[340px] rounded-xl shadow-lg"
              draggable={false}
            />
          </div>
        </div>

        {/* Zoom portrait : même géométrie que l’image de fond collage (centré dessus) ; z au-dessus du billet ; survol via globals :has. */}
        <div
          id="collage-cat-overlay"
          className="pointer-events-none hidden lg:block absolute right-[-30px] top-[128px] z-[45] w-[340px] rotate-[6deg] overflow-visible origin-center"
          aria-hidden
        >
          <img
            src="/new-image-collage.jpg"
            alt=""
            className="pointer-events-none w-full rounded-xl invisible select-none"
            draggable={false}
          />
          <div className="pointer-events-none absolute inset-0 overflow-visible">
            <img
              src="/cat.png"
              alt=""
              className="collage-zoom-portrait-img pointer-events-none absolute left-1/2 top-1/2 max-w-none h-auto w-[631px] origin-center drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
              style={{ willChange: "transform, opacity" }}
              draggable={false}
            />
          </div>
        </div>
        {/* Center text */}
        <div className="absolute top-[42%] left-[calc(50%+30px)] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div className="relative mb-4 hero-entrance overflow-hidden px-5 py-2" style={{ animation: "hero-blur-in 0.6s ease-out 0.3s both" }}>
            <span
              aria-hidden="true"
              className="absolute inset-x-1 top-1/2 -z-10 h-12 -translate-y-1/2 rotate-[-1deg] rounded-[48%] bg-[#DBB591]/45"
              style={{ clipPath: "polygon(3% 24%, 98% 12%, 94% 78%, 7% 88%)" }}
            />
            <h1
              className="whitespace-nowrap text-center font-[family-name:var(--font-noto)] text-[clamp(1.75rem,3.65vw,3.0625rem)] font-semibold leading-[1.05] tracking-[0.03em] text-[#3f2a1b]"
            >
              {siteConfig.name}
            </h1>
            {/* Glare sweep */}
            <div className="absolute inset-0 pointer-events-none" style={{ animation: "hero-glare 1.2s ease-in-out 5s both" }}>
              <div className="absolute top-0 h-full w-[60%] -skew-x-12" style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 25%, rgba(255,255,255,0.8) 48%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.8) 52%, rgba(255,255,255,0.25) 75%, transparent 100%)",
              }} />
            </div>
          </div>
          <p className="relative ml-3 px-4 py-1 font-[family-name:var(--font-noto)] text-xs uppercase tracking-[0.2em] text-[#5f5145] hero-entrance md:text-base" style={{ lineHeight: "1.8", animation: "hero-fade-in 0.5s cubic-bezier(0.4,0,0.2,1) 1.9s both" }}>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 -z-10 h-3 rotate-[1deg] rounded-[48%] bg-[#E6C48F]/45"
              style={{ clipPath: "polygon(4% 30%, 97% 14%, 94% 78%, 8% 90%)" }}
            />
            I craft and communicate
          </p>
        </div>
      </div>
      </div>
      </CursorHint>

      {/* Ripped paper quote + bio with decorative images */}
      <div id="about" className="mt-16 scroll-mt-16 md:mt-20 lg:mt-24" />
      <div className="relative translate-x-0 translate-y-[10px] lg:-translate-x-[20px] lg:translate-y-[14px]">
        <ScrollRevealText />
      </div>

      <ProfessionalExperience />

      <div id="portfolio" className="mx-auto mt-28 w-full max-w-[920px] scroll-mt-20 px-6 text-center md:mt-36 lg:mt-44">
        <div className="flex justify-center">
          <h3 className="relative isolate px-5 py-2 font-[family-name:var(--font-noto)] text-[20px] font-semibold tracking-[0.06em] text-stone-800 md:text-[26px]">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -z-10 h-9 -translate-y-1/2 rotate-[1deg] rounded-[48%] bg-[#DBB591]/55"
              style={{ clipPath: "polygon(3% 18%, 97% 24%, 94% 82%, 7% 76%)" }}
            />
            <span className="relative">Portfolio Showcase</span>
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-6 right-6 -z-10 h-1.5 rotate-[-1deg] rounded-full bg-[#8d5f35]/20"
            />
          </h3>
        </div>
        <p className={`mx-auto mt-3 max-w-[680px] ${sectionIntroBodyClass}`}>
          Explore my journey through projects, certificates, tools, and skills. Each section reflects the work, learning, and creative process behind my portfolio.
        </p>
      </div>
      <nav aria-label="Portfolio sections" className="relative z-20 mx-auto mt-8 mb-10 flex w-full max-w-[920px] flex-col items-center gap-4 px-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-5 md:gap-x-10 [&>button]:w-full [&>button]:max-w-[min(100%,280px)] sm:[&>button]:w-auto sm:[&>button]:max-w-none">
            <button
              type="button"
              onClick={() => {
                setActivePortfolioTab("projects");
                setShowMoreProjects(false);
              }}
              aria-pressed={activePortfolioTab === "projects"}
          className={`group relative isolate flex cursor-pointer items-center justify-center gap-2 px-3 py-2 font-[family-name:var(--font-noto)] text-[17px] font-semibold leading-none tracking-[0.045em] transition-transform duration-200 hover:-rotate-1 hover:scale-105 sm:text-[18px] md:text-[21px] ${
            activePortfolioTab === "projects" ? "text-stone-950" : "text-stone-600 hover:text-stone-900"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 top-1/2 -z-10 h-9 -translate-y-1/2 rotate-[-2deg] rounded-[50%] bg-[#DBB591]/75 blur-[0.2px] transition-all duration-200 ${
              activePortfolioTab === "projects" ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-90 group-hover:opacity-45"
            }`}
            style={{ clipPath: "polygon(3% 28%, 97% 13%, 93% 72%, 8% 88%)" }}
          />
          <svg className="h-4 w-4 shrink-0 -rotate-3" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 5.5h6.5v6.5H4zM13.5 5.5H20v6.5h-6.5zM4 15h6.5v3.5H4zM13.5 15H20v3.5h-6.5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
          <span className="relative">Projects</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePortfolioTab("certificates");
                setShowMoreProjects(false);
              }}
              aria-pressed={activePortfolioTab === "certificates"}
          className={`group relative isolate flex cursor-pointer items-center justify-center gap-2 px-3 py-2 font-[family-name:var(--font-noto)] text-[17px] font-semibold leading-none tracking-[0.045em] transition-transform duration-200 hover:rotate-1 hover:scale-105 sm:text-[18px] md:text-[21px] ${
            activePortfolioTab === "certificates" ? "text-stone-950" : "text-stone-600 hover:text-stone-900"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 top-1/2 -z-10 h-9 -translate-y-1/2 rotate-[1deg] rounded-[50%] bg-[#D7A66F]/70 blur-[0.2px] transition-all duration-200 ${
              activePortfolioTab === "certificates" ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-90 group-hover:opacity-45"
            }`}
            style={{ clipPath: "polygon(4% 18%, 96% 29%, 91% 83%, 10% 74%)" }}
          />
          <svg className="h-4 w-4 shrink-0 rotate-2" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 4.5h10a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.8" />
                <path d="M8 8h8M8 11h5M10 17v3l2-1.2 2 1.2v-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
          <span className="relative">Certificates</span>
            </button>
            <button
              type="button"
              onClick={() => {
            setActivePortfolioTab("tools");
                setShowMoreProjects(false);
              }}
          aria-pressed={activePortfolioTab === "tools"}
          className={`group relative isolate flex cursor-pointer items-center justify-center gap-2 px-3 py-2 font-[family-name:var(--font-noto)] text-[17px] font-semibold leading-none tracking-[0.045em] transition-transform duration-200 hover:-rotate-1 hover:scale-105 sm:text-[18px] md:text-[21px] ${
            activePortfolioTab === "tools" ? "text-stone-950" : "text-stone-600 hover:text-stone-900"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 top-1/2 -z-10 h-9 -translate-y-1/2 rotate-[-1deg] rounded-[50%] bg-[#E6C48F]/80 blur-[0.2px] transition-all duration-200 ${
              activePortfolioTab === "tools" ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-90 group-hover:opacity-45"
            }`}
            style={{ clipPath: "polygon(5% 25%, 95% 16%, 98% 68%, 7% 86%)" }}
          />
          <svg className="h-4 w-4 shrink-0 -rotate-2" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 4.5v3M12 16.5v3M5.5 8.25l2.6 1.5M15.9 15.75l2.6 1.5M5.5 15.75l2.6-1.5M15.9 8.25l2.6-1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="1.8" />
              </svg>
          <span className="relative">Tools</span>
            </button>
        <button
          type="button"
          onClick={() => {
            setActivePortfolioTab("skills");
            setShowMoreProjects(false);
          }}
          aria-pressed={activePortfolioTab === "skills"}
          className={`group relative isolate flex cursor-pointer items-center justify-center gap-2 px-3 py-2 font-[family-name:var(--font-noto)] text-[17px] font-semibold leading-none tracking-[0.045em] transition-transform duration-200 hover:rotate-1 hover:scale-105 sm:text-[18px] md:text-[21px] ${
            activePortfolioTab === "skills" ? "text-stone-950" : "text-stone-600 hover:text-stone-900"
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 top-1/2 -z-10 h-9 -translate-y-1/2 rotate-[2deg] rounded-[50%] bg-[#c9c784]/85 blur-[0.2px] transition-all duration-200 ${
              activePortfolioTab === "skills" ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-90 group-hover:opacity-45"
            }`}
            style={{ clipPath: "polygon(4% 24%, 96% 12%, 94% 78%, 8% 86%)" }}
          />
          <svg className="h-4 w-4 shrink-0 rotate-2" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 17.5c2.8-5.7 6-9.4 12-11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M7 17.5h10M8.5 13.5h7M12 6.5l2.2 2.2L18 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="relative">Skills</span>
        </button>
      </nav>
      <div className={`relative z-10 mx-auto mt-10 mb-3 grid px-4 ${
        activePortfolioTab === "tools"
          ? "justify-items-center pt-6 max-w-[920px] grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-11 lg:grid-cols-4"
          : activePortfolioTab === "skills"
            ? "pt-6 max-w-[920px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          : activePortfolioTab === "projects"
            ? "items-stretch pt-8 max-w-[990px] grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:pt-10"
            : "max-w-[930px] grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3"
      }`}>
        {visiblePortfolioItems.map((item, index) => (
          activePortfolioTab === "tools" ? (
            <React.Fragment key={`${item.title}-${index}`}>
            {"group" in item && item.group !== portfolioTools[index - 1]?.group ? (
              <h4 className="col-span-full m-0 mt-2 flex w-full items-center gap-4 font-[family-name:var(--font-noto)] text-[16px] font-semibold tracking-[0.05em] text-[#6f5036] before:h-px before:flex-1 before:bg-[#c79f79]/50 after:h-px after:flex-1 after:bg-[#c79f79]/50 md:text-[18px]">
                {TOOL_GROUP_LABEL[item.group]}
              </h4>
            ) : null}
            <div
              className="flex w-full max-w-[156px] flex-col items-center gap-2 transition-transform duration-200 hover:-translate-y-1 sm:max-w-[200px]"
            >
              <div className="flex h-[84px] w-[84px] shrink-0 items-center justify-center sm:h-[96px] sm:w-[96px] md:h-[104px] md:w-[104px]">
                <img
                  src={getPortfolioImage(item)}
                  alt={`${item.title} icon`}
                  className="max-h-full max-w-full object-contain"
                  draggable={false}
                />
              </div>
              <span className="flex min-h-[2.75rem] w-full items-end justify-center px-0.5 pb-0.5 text-center font-[family-name:var(--font-noto)] text-[11px] font-semibold uppercase leading-snug tracking-[0.06em] text-stone-700 sm:min-h-[2.6rem] sm:text-[12px] md:text-[13px]">
                {item.title}
              </span>
              {"proficiency" in item ? (
                <span
                  className={`inline-flex min-h-[22px] w-max max-w-[95%] items-center justify-center whitespace-nowrap rounded-full px-3 py-1 font-[family-name:var(--font-noto)] text-[10px] font-semibold uppercase leading-none tracking-[0.1em] sm:min-h-[24px] sm:text-[11px] md:text-[12px] md:tracking-[0.09em] ${toolProficiencyBadgeClass[item.proficiency]}`}
                >
                  {TOOL_PROFICIENCY_LABEL[item.proficiency]}
                </span>
              ) : null}
            </div>
            </React.Fragment>
          ) : activePortfolioTab === "skills" ? (
            <div
              key={`${item.title}-${index}`}
              className="relative overflow-hidden border border-[#d6c0a8]/80 bg-[#f8f2e8]/90 p-5 shadow-[0_12px_26px_rgba(80,52,22,0.12)] transition-transform duration-200 hover:-translate-y-1"
              style={{
                borderRadius: "22px 28px 20px 24px",
                clipPath: "polygon(2% 8%, 8% 2%, 94% 4%, 99% 12%, 96% 91%, 89% 99%, 5% 96%, 0% 85%)",
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 top-3 h-10 w-24 rotate-[-10deg] rounded-[48%] bg-[#c9c784]/35"
                style={{ clipPath: "polygon(5% 24%, 97% 12%, 93% 74%, 9% 86%)" }}
              />
              <p className="relative m-0 font-[family-name:var(--font-noto)] text-[16px] font-semibold leading-snug tracking-[0.04em] text-[#6f5036] sm:text-[17px] md:text-[18px]">
                {item.title}
              </p>
              <p className="relative mt-3 font-[family-name:var(--font-courier-prime)] text-[14px] font-medium leading-relaxed text-[#5f5145] md:text-[15px]">
                {"description" in item ? item.description : null}
              </p>
        </div>
          ) : activePortfolioTab === "projects" ? (
            <div
              key={`${item.title}-${index}`}
              className="flex h-full w-full -translate-y-4 flex-col items-center"
            >
              <div className="group relative w-[220px] shrink-0 rotate-[-1deg] transition-transform duration-300 hover:rotate-[1deg] hover:scale-[1.03] md:w-[260px] lg:w-[300px]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-4 -top-3 h-10 w-24 rotate-[-15deg] rounded-[48%] bg-[#DBB591]/55 blur-[0.3px]"
                  style={{ clipPath: "polygon(4% 30%, 97% 12%, 91% 70%, 10% 88%)" }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 -right-5 h-11 w-28 rotate-[10deg] rounded-[48%] bg-[#E6C48F]/60 blur-[0.3px]"
                  style={{ clipPath: "polygon(5% 22%, 96% 16%, 93% 78%, 8% 86%)" }}
                />
                <div
                  className="relative overflow-hidden bg-[#8b6543] p-3 shadow-[0_18px_34px_rgba(80,52,22,0.22)]"
                  style={{
                    borderRadius: "34px 20px 38px 24px",
                    clipPath: "polygon(2% 8%, 9% 2%, 45% 4%, 92% 1%, 99% 10%, 96% 48%, 99% 91%, 90% 99%, 52% 96%, 8% 99%, 1% 89%, 4% 52%)",
                  }}
                >
                  <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(255,239,211,0.22),transparent_24%),radial-gradient(circle_at_78%_70%,rgba(63,42,27,0.22),transparent_28%)]" />
                  <div className="pointer-events-none absolute left-2 top-4 z-20 flex h-[calc(100%-32px)] flex-col justify-between">
                    {[0, 1, 2, 3].map((hole) => (
                      <span key={`left-${hole}`} className="h-3 w-2 rounded-[3px] bg-[#f7ead9]/85" />
                    ))}
      </div>
                  <div className="pointer-events-none absolute right-2 top-4 z-20 flex h-[calc(100%-32px)] flex-col justify-between">
                    {[0, 1, 2, 3].map((hole) => (
                      <span key={`right-${hole}`} className="h-3 w-2 rounded-[3px] bg-[#f7ead9]/85" />
                    ))}
                  </div>
                  <div
                    className="relative overflow-hidden border border-[#f1d7b7]/70 bg-[#ead8bf]"
                    style={{
                      borderRadius: "18px 12px 22px 16px",
                      clipPath: "polygon(2% 5%, 98% 1%, 96% 95%, 6% 99%, 0% 58%)",
                    }}
                  >
                    <img
                      src={getPortfolioImage(item)}
                      alt={`${item.title} preview`}
                      className="aspect-video w-full scale-[1.04] object-cover transition-transform duration-300 group-hover:scale-[1.09]"
                      draggable={false}
                    />
                    <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.22),transparent_34%,transparent_68%,rgba(255,255,255,0.12))]" />
                  </div>
                </div>
              </div>
              <div className="mt-3 flex w-full max-w-[280px] flex-1 flex-col items-center justify-end">
                <h4 className="m-0 line-clamp-2 min-h-[2.75em] w-full px-1 text-center font-[family-name:var(--font-noto)] text-[15px] font-semibold leading-snug tracking-[0.03em] text-stone-800 md:text-[16px] lg:text-[17px]">
                  {item.title}
                </h4>
                {"href" in item ? (
                  <button
                    type="button"
                    onPointerDown={(e) => openProjectDetails(e, item)}
                    onClick={(e) => openProjectDetails(e, item)}
                    className="group relative isolate z-30 mt-2 inline-flex shrink-0 items-center px-5 py-2 font-[family-name:var(--font-noto)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3f2a1b] transition-transform duration-200 hover:-translate-y-0.5 md:text-[12px]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-1/2 -z-10 h-10 -translate-y-1/2 rotate-[1deg] rounded-[48%] border border-[#c79f79]/75 bg-[#DBB591]/85 shadow-[0_8px_16px_rgba(80,52,22,0.16)] transition-transform duration-200 group-hover:scale-x-105"
                      style={{ clipPath: "polygon(4% 18%, 97% 10%, 94% 82%, 6% 90%)" }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-2 top-1/2 -z-10 h-6 w-12 -translate-y-1/2 rotate-[-8deg] rounded-[50%] bg-white/25"
                      style={{ clipPath: "polygon(8% 20%, 96% 9%, 92% 76%, 12% 88%)" }}
                    />
                    Learn more
                  </button>
                ) : null}
              </div>
            </div>
          ) : (
            <div key={`${item.title}-${index}`} className="flex w-full -translate-y-12 flex-col items-center">
            <div className="relative w-[210px] md:w-[250px] lg:w-[290px]">
              <img
                src="/hall.png"
                alt="Decorative hanging frame"
                className="block h-auto w-full"
                draggable={false}
              />
              <div
                className="absolute left-[6.4%] top-[33.4%] z-20 h-[40%] w-[87.2%] overflow-hidden border border-[#b88b63]/45 bg-[#ead8bf]/55 p-[3px] shadow-[inset_0_0_0_1px_rgba(80,55,35,0.12)]"
                style={{
                  clipPath: "polygon(0.8% 0%, 99.2% 0%, 98.6% 100%, 1.4% 100%)",
                }}
              >
                <img
                  src={getPortfolioImage(item)}
                  alt={`${item.title} preview`}
                  className={`h-full w-full scale-[1.02] object-cover ${activePortfolioTab === "certificates" ? "cursor-pointer" : ""}`}
                  style={{
                    clipPath: "polygon(0.8% 0%, 99.2% 0%, 98.6% 100%, 1.4% 100%)",
                  }}
                  onClick={activePortfolioTab === "certificates" ? (e) => openCertificateImageInNewTab(e, item) : undefined}
                  draggable={false}
                />
              </div>
            </div>
              <button
                type="button"
                onPointerDown={(e) => openCertificateImageInNewTab(e, item)}
                onClick={(e) => openCertificateImageInNewTab(e, item)}
                className="group relative isolate z-30 -mt-14 inline-flex items-center px-5 py-2 font-[family-name:var(--font-noto)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#3f2a1b] transition-transform duration-200 hover:-translate-y-0.5 md:-mt-16 md:text-[12px] lg:-mt-[72px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 -z-10 h-10 -translate-y-1/2 rotate-[-1deg] rounded-[48%] border border-[#c79f79]/75 bg-[#DBB591]/85 shadow-[0_8px_16px_rgba(80,52,22,0.16)] transition-transform duration-200 group-hover:scale-x-105"
                  style={{ clipPath: "polygon(3% 20%, 98% 12%, 95% 80%, 7% 88%)" }}
                />
                <span
                  aria-hidden="true"
                  className="absolute left-2 top-1/2 -z-10 h-6 w-12 -translate-y-1/2 rotate-[7deg] rounded-[50%] bg-white/25"
                  style={{ clipPath: "polygon(6% 24%, 94% 8%, 90% 74%, 10% 90%)" }}
                />
                View certificate
              </button>
          </div>
          )
        ))}
      </div>
      {(activePortfolioTab === "projects" || activePortfolioTab === "certificates") && remainingPortfolioItems > 0 && (
      <div className="mt-8 mb-10 flex justify-center px-4 md:mt-10 md:mb-12">
        <button
          type="button"
          onClick={() => setShowMoreProjects((prev) => !prev)}
          className="group relative isolate inline-flex items-center gap-2 px-7 py-2.5 font-[family-name:var(--font-noto)] text-[12px] font-semibold uppercase tracking-[0.14em] text-[#2f2a1f] transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -z-10 h-11 -translate-y-1/2 rotate-[1deg] rounded-[48%] border border-[#9f9a63]/75 bg-[#c9c784]/90 shadow-[0_8px_16px_rgba(80,74,28,0.16)] transition-transform duration-200 group-hover:scale-x-105"
            style={{ clipPath: "polygon(4% 18%, 96% 10%, 98% 78%, 8% 90%)" }}
          />
          <span
            aria-hidden="true"
            className="absolute left-4 top-1/2 -z-10 h-6 w-14 -translate-y-1/2 rotate-[-8deg] rounded-[50%] bg-white/25"
            style={{ clipPath: "polygon(7% 22%, 95% 10%, 91% 74%, 10% 88%)" }}
          />
          <span>
            {showMoreProjects
              ? "Show less"
              : `Show ${remainingPortfolioItems} more`}
          </span>
        </button>
      </div>
      )}

      <section
        id="captured-moments"
        className="mx-auto mt-20 w-full max-w-[1020px] scroll-mt-20 px-6 pb-8 text-center md:mt-28 md:pb-10 lg:mt-32"
        aria-labelledby="captured-moments-heading"
      >
        <div className="inline-flex items-center gap-3">
          <span
            className="h-7 w-7 opacity-100"
            style={{
              backgroundColor: "#B8863B",
              WebkitMaskImage: "url('/star.svg')",
              WebkitMaskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskImage: "url('/star.svg')",
              maskSize: "contain",
              maskRepeat: "no-repeat",
              maskPosition: "center",
              filter: "drop-shadow(0 0 7px rgba(184,134,59,0.55))",
            }}
          />
          <h3
            id="captured-moments-heading"
            className="relative isolate px-5 py-2 font-[family-name:var(--font-noto)] text-[20px] font-semibold tracking-[0.06em] text-stone-800 md:text-[26px]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -z-10 h-9 -translate-y-1/2 rotate-[1deg] rounded-[48%] bg-[#DBB591]/55"
              style={{ clipPath: "polygon(3% 18%, 97% 24%, 94% 82%, 7% 76%)" }}
            />
            <span className="relative">Captured Moments</span>
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-6 right-6 -z-10 h-1.5 rotate-[-1deg] rounded-full bg-[#8d5f35]/20"
            />
          </h3>
          <span
            className="h-7 w-7 opacity-100"
            style={{
              backgroundColor: "#B8863B",
              WebkitMaskImage: "url('/star.svg')",
              WebkitMaskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskImage: "url('/star.svg')",
              maskSize: "contain",
              maskRepeat: "no-repeat",
              maskPosition: "center",
              filter: "drop-shadow(0 0 7px rgba(184,134,59,0.55))",
            }}
          />
        </div>
        <p className={`mx-auto mt-3 max-w-[620px] ${sectionIntroBodyClass}`}>
          A small visual space for photos, memories, and moments collected along the creative journey.
        </p>

        <div className="mt-6 flex w-full justify-center px-2 sm:mt-8 sm:px-4">
          <div className="w-full max-w-[880px]">
            <CapturedMomentsBook moments={capturedMomentSpreads} />
          </div>
        </div>
      </section>

      <div id="contact" className="mx-auto mt-14 w-full max-w-[1240px] scroll-mt-20 px-6 pb-16 md:mt-20 md:pb-20 lg:mt-24 lg:pb-24">
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-3">
          <span
            className="h-7 w-7 opacity-100"
            style={{
              backgroundColor: "#B8863B",
              WebkitMaskImage: "url('/star.svg')",
              WebkitMaskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskImage: "url('/star.svg')",
              maskSize: "contain",
              maskRepeat: "no-repeat",
              maskPosition: "center",
              filter: "drop-shadow(0 0 7px rgba(184,134,59,0.55))",
            }}
          />
          <h3 className="relative isolate px-5 py-2 font-[family-name:var(--font-noto)] text-[20px] font-semibold tracking-[0.06em] text-stone-800 md:text-[26px]">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 -z-10 h-9 -translate-y-1/2 rotate-[-1deg] rounded-[48%] bg-[#DBB591]/55"
              style={{ clipPath: "polygon(4% 22%, 96% 12%, 94% 78%, 8% 88%)" }}
            />
            <span className="relative">Contact</span>
            <span
              aria-hidden="true"
              className="absolute bottom-1 left-5 right-5 -z-10 h-1.5 rotate-[1deg] rounded-full bg-[#8d5f35]/20"
            />
          </h3>
          <span
            className="h-7 w-7 opacity-100"
            style={{
              backgroundColor: "#B8863B",
              WebkitMaskImage: "url('/star.svg')",
              WebkitMaskSize: "contain",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              maskImage: "url('/star.svg')",
              maskSize: "contain",
              maskRepeat: "no-repeat",
              maskPosition: "center",
              filter: "drop-shadow(0 0 7px rgba(184,134,59,0.55))",
            }}
          />
          </div>
        </div>

        <div className="mx-auto mt-8 grid w-full max-w-[1200px] grid-cols-1 gap-10 text-center lg:mt-10 lg:grid-cols-2 lg:items-stretch lg:gap-x-14 lg:gap-y-10 lg:text-left">
          <div className="flex w-full max-w-[560px] flex-col items-stretch justify-self-center gap-6 lg:h-full lg:max-w-none lg:justify-self-stretch lg:gap-6">
            <div
              className="relative flex h-full min-h-0 flex-col gap-0 overflow-hidden border border-[#dcc7af]/80 bg-[#f8f2e8]/90 py-3 pl-7 pr-4 shadow-[0_18px_42px_rgba(80,52,22,0.16)]"
              style={{
                borderRadius: "24px 34px 24px 32px",
                clipPath: "polygon(1% 7%, 8% 1%, 95% 3%, 99% 11%, 97% 92%, 91% 99%, 4% 96%, 0% 88%)",
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 bottom-8 h-12 w-32 rotate-[-12deg] rounded-[48%] bg-[#E6C48F]/40"
                style={{ clipPath: "polygon(5% 24%, 97% 14%, 93% 74%, 9% 86%)" }}
              />
              <div className="relative z-[1] shrink-0 text-center lg:text-left">
                <p className="font-[family-name:var(--font-noto)] text-[21px] font-semibold leading-none tracking-[0.045em] text-[#8d5f35] md:text-[24px]">
                  Connect with me
                </p>
                <p className={`mx-auto mt-1.5 max-w-[620px] lg:mx-0 ${sectionIntroBodyLooseClass}`}>
                  Find me across platforms and follow the next creative experiments.
                </p>
              </div>

              <div className="relative z-[1] flex w-full min-h-0 flex-col items-center justify-center py-2 lg:flex-1 lg:py-2">
              {/* Réseaux : grille 2×2 centrée horizontalement et verticalement */}
              <motion.div
                className="relative mx-4 my-6 grid w-max max-w-full grid-cols-2 justify-items-center gap-x-14 gap-y-10 px-2"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
              >
              {/* Instagram */}
              <motion.a
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.4 }}
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group relative isolate flex h-20 w-20 shrink-0 items-center justify-center text-stone-700 transition-transform duration-200 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rotate-[-5deg] rounded-[45%] bg-[#f3e8d9] shadow-[0_8px_18px_rgba(80,52,22,0.12)] transition-transform duration-200 group-hover:scale-110"
                  style={{ clipPath: "polygon(8% 5%, 94% 9%, 96% 86%, 13% 98%, 2% 18%)" }}
                />
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.42.37 1.05.42 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.42 2.22a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.17-1.05.37-2.22.42-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.42a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.17-.42-.37-1.05-.42-2.22-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.42-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.17 1.05-.37 2.22-.42 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.86 5.86 0 0 0-2.12 1.38A5.86 5.86 0 0 0 .64 4.14c-.3.76-.5 1.64-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12.66.66 1.33 1.07 2.12 1.38.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.31 1.46-.72 2.12-1.38.66-.66 1.07-1.33 1.38-2.12.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.12A5.86 5.86 0 0 0 19.86.64c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
                </svg>
              </motion.a>
              {/* Facebook */}
              <motion.a
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.4 }}
                href={siteConfig.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="group relative isolate flex h-20 w-20 shrink-0 items-center justify-center text-stone-700 transition-transform duration-200 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rotate-[2deg] rounded-[45%] bg-[#f3e8d9] shadow-[0_8px_18px_rgba(80,52,22,0.12)] transition-transform duration-200 group-hover:scale-110"
                  style={{ clipPath: "polygon(9% 7%, 91% 4%, 98% 85%, 15% 97%, 3% 20%)" }}
                />
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.8-4.7 4.54-4.7 1.32 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.27h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
                </svg>
              </motion.a>
              {/* LinkedIn */}
              <motion.a
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.4 }}
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group relative isolate flex h-20 w-20 shrink-0 items-center justify-center text-stone-700 transition-transform duration-200 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rotate-[3deg] rounded-[45%] bg-[#f3e8d9] shadow-[0_8px_18px_rgba(80,52,22,0.12)] transition-transform duration-200 group-hover:scale-110"
                  style={{ clipPath: "polygon(8% 8%, 94% 4%, 99% 82%, 16% 96%, 2% 22%)" }}
                />
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </motion.a>
              {/* TikTok */}
              <motion.a
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.4 }}
                href={siteConfig.links.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="group relative isolate flex h-20 w-20 shrink-0 items-center justify-center text-stone-700 transition-transform duration-200 hover:-translate-y-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rotate-[-3deg] rounded-[45%] bg-[#f3e8d9] shadow-[0_8px_18px_rgba(80,52,22,0.12)] transition-transform duration-200 group-hover:scale-110"
                  style={{ clipPath: "polygon(10% 6%, 92% 5%, 97% 88%, 14% 96%, 4% 17%)" }}
                />
                <svg className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                </svg>
              </motion.a>
            </motion.div>
              <a
                href={`mailto:${siteConfig.links.email}`}
                className="group relative isolate mb-3 inline-flex max-w-full items-center gap-2.5 px-5 py-2.5 font-[family-name:var(--font-noto)] text-[14px] font-semibold tracking-[0.02em] text-[#553721] no-underline transition-transform duration-200 hover:-translate-y-0.5 sm:text-[16px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rotate-[-1deg] rounded-[24px] bg-[#f3e8d9] shadow-[0_8px_18px_rgba(80,52,22,0.12)] transition-transform duration-200 group-hover:scale-105"
                  style={{ clipPath: "polygon(2% 10%, 97% 3%, 99% 88%, 4% 97%)" }}
                />
                <svg className="h-5 w-5 shrink-0 text-[#8d5f35]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 6h16v12H4z" />
                  <path d="m4 8 8 6 8-6" />
                </svg>
                {siteConfig.links.email}
              </a>
              <a
                href={`tel:${siteConfig.links.phone.replace(/\s/g, "")}`}
                className="group relative isolate mb-4 inline-flex max-w-full items-center gap-2.5 px-5 py-2.5 font-[family-name:var(--font-noto)] text-[14px] font-semibold tracking-[0.02em] text-[#553721] no-underline transition-transform duration-200 hover:-translate-y-0.5 sm:text-[16px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 rotate-[1deg] rounded-[24px] bg-[#f3e8d9] shadow-[0_8px_18px_rgba(80,52,22,0.12)] transition-transform duration-200 group-hover:scale-105"
                  style={{ clipPath: "polygon(3% 4%, 98% 9%, 97% 96%, 2% 90%)" }}
                />
                <svg className="h-5 w-5 shrink-0 text-[#8d5f35]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {siteConfig.links.phone}
              </a>
              </div>
            </div>
          </div>

          <div className="flex w-full max-w-[560px] justify-self-center lg:h-full lg:max-w-none lg:w-full lg:justify-self-stretch">
            <form
          className="relative flex h-full min-h-0 flex-col overflow-hidden border border-[#dcc7af]/80 bg-[#f8f2e8]/90 py-3 pl-7 pr-4 shadow-[0_18px_42px_rgba(80,52,22,0.16)]"
          style={{
            borderRadius: "24px 34px 24px 32px",
            clipPath: "polygon(1% 7%, 8% 1%, 95% 3%, 99% 11%, 97% 92%, 91% 99%, 4% 96%, 0% 88%)",
          }}
          onSubmit={handleContactSubmit}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 bottom-8 h-12 w-32 rotate-[-12deg] rounded-[48%] bg-[#E6C48F]/40"
            style={{ clipPath: "polygon(5% 24%, 97% 14%, 93% 74%, 9% 86%)" }}
          />
          <p className="font-[family-name:var(--font-noto)] text-[21px] font-semibold leading-none tracking-[0.045em] text-[#8d5f35] md:text-[24px]">
            Get in touch
          </p>
          <p className={`mt-1.5 ${sectionIntroBodyLooseClass}`}>
            Send a message for collaborations, opportunities, or questions.
          </p>
          {contactSent ? (
            <div
              className="relative mt-4 overflow-hidden border border-[#b9a96f]/90 bg-[#f4efd1] px-4 py-5 text-center shadow-[0_14px_30px_rgba(80,74,28,0.14)]"
              style={{
                borderRadius: "24px 18px 26px 20px",
                clipPath: "polygon(3% 4%, 96% 2%, 99% 14%, 96% 92%, 90% 99%, 7% 96%, 1% 84%)",
              }}
            >
              <span
                aria-hidden="true"
                className="absolute -left-8 top-5 h-10 w-28 rotate-[-12deg] rounded-[48%] bg-white/35"
                style={{ clipPath: "polygon(5% 24%, 96% 12%, 92% 74%, 8% 88%)" }}
              />
              <span
                aria-hidden="true"
                className="absolute -right-8 bottom-4 h-10 w-32 rotate-[9deg] rounded-[48%] bg-[#c9c784]/35"
                style={{ clipPath: "polygon(5% 22%, 96% 14%, 93% 78%, 8% 88%)" }}
              />
              <div className="relative mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#b9a96f]/80 bg-white/45 text-[#4f4a25]">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <p className="relative font-[family-name:var(--font-noto)] text-[21px] font-semibold leading-none tracking-[0.045em] text-[#4f4a25] md:text-[24px]">
                Message sent
              </p>
              <p className="relative mt-2 font-[family-name:var(--font-courier-prime)] text-[13px] leading-relaxed text-stone-600">
                Thank you. Your message has been sent successfully.
              </p>
            </div>
          ) : (
          <div className="mt-4 grid gap-3">
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Your name"
              className="h-11 rounded-2xl border border-[#d6c0a8] bg-[#f3e8d9] px-3.5 font-[family-name:var(--font-noto)] text-[15px] font-medium tracking-[0.02em] text-[#553721] placeholder:text-[#8d735c] focus:outline-none focus:ring-2 focus:ring-[#DBB591]/70"
            />
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="Your email"
              className="h-11 rounded-2xl border border-[#d6c0a8] bg-[#f3e8d9] px-3.5 font-[family-name:var(--font-noto)] text-[15px] font-medium tracking-[0.02em] text-[#553721] placeholder:text-[#8d735c] focus:outline-none focus:ring-2 focus:ring-[#DBB591]/70"
            />
            <textarea
              rows={5}
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              placeholder="Write your message here..."
              className="rounded-2xl border border-[#d6c0a8] bg-[#f3e8d9] px-3.5 py-2 font-[family-name:var(--font-noto)] text-[15px] font-medium leading-[1.6] tracking-[0.02em] text-[#553721] placeholder:text-[#8d735c] focus:outline-none focus:ring-2 focus:ring-[#DBB591]/70"
            />
            {contactStatus ? (
              <div
                role="alert"
                className="relative overflow-hidden border border-[#d6a48f] bg-[#f1d7c9]/45 px-4 py-3 font-[family-name:var(--font-courier-prime)] text-[13px] leading-relaxed text-[#6f3f2e]"
                style={{
                  borderRadius: "18px 22px 16px 20px",
                  clipPath: "polygon(2% 8%, 96% 3%, 99% 18%, 97% 91%, 7% 98%, 0% 86%)",
                }}
              >
                {contactStatus}
              </div>
            ) : null}
            <button
              type="submit"
              disabled={isSendingContact}
              className="group relative isolate mt-6 mb-2 inline-flex h-11 items-center justify-center justify-self-start px-6 font-[family-name:var(--font-noto)] text-[14px] font-semibold tracking-[0.08em] text-[#3f2a1b] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 -z-10 h-10 -translate-y-1/2 rotate-[1deg] rounded-[48%] bg-[#DBB591]/85 transition-transform duration-200 group-hover:scale-x-105"
                style={{ clipPath: "polygon(4% 18%, 97% 10%, 94% 82%, 8% 88%)" }}
              />
              {isSendingContact ? "Sending..." : "Send message"}
            </button>
          </div>
          )}
            </form>
          </div>
        </div>
      </div>

      {/* Sections — hidden for now */}
      <div className="hidden flex-col items-center px-4 pb-24 relative z-10">
        {/* Navigation pills */}
        <nav className="flex flex-wrap justify-center gap-3 mb-16">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(i)}
              className={`px-5 py-2 rounded-full font-mono text-xs transition-all ${
                i === activeTab
                  ? "bg-accent/15 text-accent border border-accent/30"
                  : "text-text-muted hover:text-text-secondary border border-editor-border hover:border-text-muted/30"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Section content card */}
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <h2 className="font-sans text-4xl md:text-5xl text-text-primary">
                {activeSection.title}
              </h2>
              <p className="text-text-secondary leading-relaxed text-base md:text-lg">
                {renderBold(activeSection.description)}
              </p>
              {activeSection.highlights.length > 0 && (
                <ul className="space-y-3">
                  {activeSection.highlights.map((h, i) => (
                    <li key={i} className="flex gap-3 text-text-secondary/90 leading-relaxed">
                      <span className="text-accent mt-1 shrink-0">-</span>
                      <span>{renderBold(h.text)}</span>
                    </li>
                  ))}
                </ul>
              )}
              {activeSection.cta && activeSection.cta.url && (
                <a
                  href={activeSection.cta.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-mono text-sm text-accent hover:text-accent/80 transition-colors underline decoration-accent/30 hover:decoration-accent underline-offset-4"
                >
                  {activeSection.cta.label} &rarr;
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
