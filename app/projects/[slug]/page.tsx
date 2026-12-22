import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { portfolioProjects } from "@/lib/portfolioProjects";
import { BackToPortfolioLink } from "@/app/components/back-to-portfolio-link";
import { HomeFromProjectLink } from "@/app/components/home-from-project-link";

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = portfolioProjects.find((item) => item.slug === params.slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: `${project.title} — Project`,
    description: project.description,
  };
}

/** Visuel projet sans « carte » : image seule, contour découpé, légère inclinaison. */
function ProjectHeroImage({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="relative m-0 w-full">
      <img
        src={src}
        alt={alt}
        className="block w-full object-cover object-center shadow-[0_32px_56px_-18px_rgba(38,30,22,0.28)] md:shadow-[0_40px_64px_-20px_rgba(38,30,22,0.3)] lg:rotate-[1.35deg]"
        style={{
          height: "clamp(260px, 52vw, 480px)",
          clipPath:
            "polygon(0% 4%, 5% 0%, 94% 0%, 100% 9%, 100% 93%, 95% 100%, 6% 100%, 0% 96%)",
        }}
        draggable={false}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-6 left-[4%] right-[10%] z-[0] hidden h-[14px] bg-[#c9a972]/38 blur-[1px] md:block lg:rotate-[-3deg]"
        style={{ clipPath: "polygon(2% 40%, 100% 28%, 98% 100%, 6% 90%)" }}
      />
    </figure>
  );
}

/** Bouton « View demo » sous l’image — absent si aucune URL réelle n’est configurée. */
function ProjectDemoButton({ demoUrl }: { demoUrl?: string }) {
  const trimmed = demoUrl?.trim();
  if (!trimmed || trimmed === "#") return null;

  const isExternalHref = !!(
    trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("mailto:")
  );

  const ctaSurface = (
    <>
      <span
        aria-hidden
        className="absolute inset-[-3px] -z-10 bg-[#DBB591]/90 transition-[transform] duration-200 group-hover:scale-[1.02]"
        style={{
          clipPath: "polygon(4% 22%, 97% 6%, 99% 78%, 5% 92%)",
          border: "1px solid rgba(180,143,116,0.55)",
          boxShadow: "inset 0 1px 0 rgba(255,252,246,0.4), 0 12px 28px rgba(80,52,22,0.16)",
        }}
      />
      <span aria-hidden className="relative mr-2 text-[1.15rem] leading-none opacity-95">
        ↗
      </span>
      <span className="relative">View demo</span>
    </>
  );

  const ctaClassInteractive =
    "group relative isolate inline-flex cursor-pointer items-center px-10 py-[14px] font-[family-name:var(--font-noto)] text-[14px] font-semibold uppercase tracking-[0.11em] text-[#362618] transition-transform duration-200 hover:translate-x-px hover:opacity-95";

  let demoTrigger: ReactNode;
  if (isExternalHref && trimmed) {
    demoTrigger = (
      <a
        href={trimmed}
        target="_blank"
        rel="noopener noreferrer"
        className={ctaClassInteractive}
        aria-label={`View demo — opens ${trimmed.includes("mailto:") ? "email" : "new tab"}`}
      >
        {ctaSurface}
      </a>
    );
  } else if (trimmed) {
    demoTrigger = (
      <Link href={trimmed} className={ctaClassInteractive} aria-label="View demo">
        {ctaSurface}
      </Link>
    );
  } else {
    demoTrigger = null;
  }

  if (!demoTrigger) return null;

  return (
    <section id="demo" className="relative mt-14 w-full md:mt-16" aria-label="Demo">
      <div className="flex w-full justify-center pt-2">
        {demoTrigger}
      </div>
    </section>
  );
}

/** Bords façon papier déchiré — formes différentes par index. */
const TECH_CHIP_CLIP_PATHS = [
  "polygon(0% 42%, 4% 18%, 12% 8%, 41% 0%, 78% 2%, 98% 12%, 100% 38%, 97% 68%, 100% 88%, 94% 100%, 58% 98%, 22% 100%, 6% 90%, 0% 72%)",
  "polygon(2% 8%, 18% 0%, 62% 2%, 96% 0%, 100% 24%, 98% 56%, 100% 82%, 88% 100%, 48% 97%, 12% 100%, 0% 76%, 2% 48%)",
  "polygon(0% 58%, 3% 22%, 10% 6%, 55% 0%, 94% 4%, 100% 42%, 97% 78%, 100% 96%, 52% 100%, 14% 98%, 0% 82%)",
  "polygon(4% 0%, 90% 2%, 100% 18%, 98% 48%, 100% 78%, 86% 100%, 30% 98%, 0% 94%, 0% 62%, 8% 32%)",
  "polygon(0% 78%, 0% 42%, 6% 12%, 28% 0%, 92% 2%, 100% 44%, 96% 70%, 100% 92%, 70% 100%, 28% 98%, 6% 88%)",
  "polygon(2% 16%, 14% 0%, 74% 0%, 98% 8%, 100% 62%, 96% 90%, 48% 100%, 14% 98%, 0% 74%, 8% 40%)",
] as const;

/** Étiquettes « collage / Scotch » : couches, ombre de relief, léger brillant bande autocollante. */
function ProjectTechnologyUsed({ tools }: { tools: string[] }) {
  const rotates = ["-2.75deg", "2.1deg", "-1.4deg", "1.85deg", "-2deg", "2.45deg"] as const;
  const washTones = [
    "linear-gradient(165deg, rgba(245,229,206,0.97) 0%, rgba(222,185,154,0.92) 45%, rgba(212,173,138,0.88) 100%)",
    "linear-gradient(175deg, rgba(238,219,190,0.95) 15%, rgba(218,177,146,0.9) 100%)",
    "linear-gradient(190deg, rgba(248,235,218,0.96) 0%, rgba(224,195,164,0.88) 60%)",
    "linear-gradient(160deg, rgba(232,210,178,0.94) 0%, rgba(204,169,138,0.86) 100%)",
    "linear-gradient(180deg, rgba(242,224,196,0.95) 0%, rgba(214,178,148,0.87) 100%)",
    "linear-gradient(170deg, rgba(236,214,182,0.93) 8%, rgba(206,174,138,0.85) 90%)",
  ] as const;

  return (
    <ul
      className="relative mt-7 flex max-w-2xl list-none flex-wrap gap-x-3 gap-y-5 p-0 pl-0.5 md:mt-8 md:gap-x-5 md:gap-y-7 md:pl-1"
      aria-labelledby="project-technology-heading"
    >
      {tools.map((tool, index) => {
        const clip = TECH_CHIP_CLIP_PATHS[index % TECH_CHIP_CLIP_PATHS.length];
        const rotate = rotates[index % rotates.length];
        const wash = washTones[index % washTones.length];
        const nudge = index % 3 === 1 ? "md:translate-x-3" : index % 3 === 2 ? "md:-translate-x-1" : "";
        return (
          <li key={`${tool}-${index}`} className={nudge} style={{ transform: `rotate(${rotate})` }}>
            <span className="group relative isolate inline-flex items-center px-3.5 py-2 md:px-5 md:py-2.5">
              {/* Ombre portée « feuille posée » */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-1.5 top-[8px] -z-20 h-full w-[88%] bg-[rgba(82,54,34,0.13)] blur-[1.75px]"
                style={{
                  clipPath: clip,
                  transform: `translate(${2 + index}px, ${3 + index}px) rotate(-0.5deg)`,
                }}
              />
              <span
                aria-hidden
                className="absolute inset-[-2px] -z-10 transition-[transform] duration-300 group-hover:scale-[1.035]"
                style={{
                  clipPath: clip,
                  border: "1px solid rgba(95,69,48,0.38)",
                  background: wash,
                  boxShadow:
                    "inset 0 1px 0 rgba(255,252,246,0.51), inset 0 -5px 10px rgba(120,82,54,0.055), 0 2px 0 rgba(172,134,104,0.2), 0 9px 20px rgba(72,46,28,0.11)",
                }}
              />
              {/* Brillant bord « scotch » */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-[-2px] -z-[5] opacity-[0.33]"
                style={{
                  clipPath: clip,
                  background:
                    "linear-gradient(104deg, rgba(255,255,255,0.52) 0%, transparent 42%, transparent 58%, rgba(255,251,238,0.18) 100%)",
                }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute left-[12%] right-[18%] top-[-0.5px] z-0 h-px bg-[rgba(255,252,246,0.72)] opacity-70"
              />
              <span className="relative z-[1] font-[family-name:var(--font-noto)] text-[clamp(13px,1.8vw,16px)] font-semibold leading-tight tracking-[0.04em] text-[#301c14] md:text-[17px]">
                {tool}
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = portfolioProjects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-24 pt-10 text-stone-900 md:pb-28 md:pt-12">
      <div className="mx-auto max-w-[1040px] px-5 md:px-8">
        <nav aria-label="Project navigation" className="flex flex-wrap items-center gap-3">
          <HomeFromProjectLink />
          <BackToPortfolioLink className="group relative isolate inline-flex items-center gap-2 px-5 py-[10px] font-[family-name:var(--font-noto)] text-[13px] font-semibold uppercase tracking-[0.14em] text-stone-900 transition-transform duration-200 hover:translate-x-[1px]">
          <span
            aria-hidden
            className="absolute inset-[-3px] -z-10 bg-[#c9c784] transition-[transform] duration-200 group-hover:scale-[1.02] group-hover:bg-[#bfbf78]"
            style={{
              clipPath: "polygon(4% 20%, 97% 8%, 98% 80%, 6% 92%)",
              border: "1px solid rgba(110,103,42,0.45)",
              boxShadow: "inset 0 1px 0 rgba(255,252,238,0.35), 0 14px 30px rgba(80,74,28,0.2)",
            }}
          />
          <span className="text-lg leading-none">←</span>
          <span className="relative">Back to portfolio</span>
        </BackToPortfolioLink>
        </nav>

        <section className="relative mt-8 md:mt-10 lg:mt-8" aria-labelledby="project-main-title">
          <div className="grid gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:items-start lg:gap-14">
            <div>
              <p className="text-center font-[family-name:var(--font-noto)] text-[clamp(18px,3.2vw,26px)] font-semibold tracking-[0.045em] text-[#5c4a41] lg:text-left">
                Study &amp; craft
              </p>
              <h1
                id="project-main-title"
                className="relative isolate mt-3 text-center font-[family-name:var(--font-noto)] text-[clamp(2.3rem,5.8vw,4.05rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-stone-900 lg:text-left"
              >
                <span
                  aria-hidden
                  className="absolute -inset-x-4 -inset-y-2 -z-10 rotate-[0.55deg] rounded-[52%] bg-[#ebd5bb]/72"
                  style={{ clipPath: "polygon(2% 12%, 98% 4%, 100% 88%, 4% 100%, 0% 58%)" }}
                />
                <span className="relative">{project.title}</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-center font-[family-name:var(--font-noto)] text-[clamp(16px,2.15vw,20px)] font-medium leading-relaxed tracking-[0.02em] text-stone-600 lg:mx-0 lg:max-w-[38rem] lg:text-left">
                {project.tagline}
              </p>
              <span
                aria-hidden
                className="mx-auto mt-10 block max-w-[200px] border-b-[3px] border-dashed border-[#c9ae86]/80 lg:mx-0 lg:max-w-[240px]"
              />
            </div>

            <div className="-mx-3 flex flex-col self-start sm:mx-0 lg:-mr-4 lg:pl-4">
              <ProjectHeroImage src={project.image} alt={project.title} />
              <ProjectDemoButton demoUrl={project.demoUrl} />
            </div>
          </div>
        </section>

        <section className="relative mt-16 border-t-[3px] border-dashed border-[#c9ae86]/80 pt-14 md:mt-20 md:pt-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-x-12 xl:gap-x-16">
            <div className="min-w-0" aria-labelledby="project-responsibility-heading">
              <h2
                id="project-responsibility-heading"
                className="font-[family-name:var(--font-noto)] text-[clamp(20px,3vw,28px)] font-semibold leading-snug tracking-[0.035em] text-[#5c4a41]"
              >
                What was my responsibility
              </h2>
              <ul className="mt-5 list-none space-y-4 p-0 font-[family-name:var(--font-noto)] text-[clamp(15px,2vw,18px)] font-medium leading-[1.65] tracking-[0.02em] text-stone-600 md:space-y-[1.125rem] md:text-[17px] md:leading-[1.7]">
                {project.responsibilities.map((item, index) => (
                  <li key={`${project.slug}-responsibility-${index}`} className="relative flex gap-3 ps-1 md:gap-4">
                    <span
                      aria-hidden
                      className="mt-[0.08em] inline-flex min-w-[1.125rem] shrink-0 items-start justify-center font-[family-name:var(--font-noto)] text-[clamp(18px,2.5vw,22px)] font-semibold leading-[0.9] text-[#876445] opacity-95 md:min-w-[1.25rem] md:text-[24px]"
                    >
                      •
                    </span>
                    <span className="min-w-0 flex-1 pt-[0.08em]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="relative min-w-0 border-t-2 border-dashed border-[#c9ae86]/75 pt-10 lg:border-l-2 lg:border-t-0 lg:pl-10 lg:pt-1 xl:pl-14"
              aria-labelledby="project-technology-heading"
            >
              <h2
                id="project-technology-heading"
                className="font-[family-name:var(--font-noto)] text-[clamp(20px,3vw,28px)] font-semibold leading-snug tracking-[0.035em] text-[#5c4a41]"
              >
                Technology used
              </h2>
              <ProjectTechnologyUsed tools={project.tools} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
