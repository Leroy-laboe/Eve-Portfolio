import React from "react";
import { professionalExperience } from "@/lib/professionalExperience";

const CARD_TILT = ["lg:rotate-[-1.2deg]", "lg:rotate-[0.8deg]", "lg:rotate-[-0.6deg]"];
const TAPE_COLOR = ["bg-[#DBB591]/60", "bg-[#c9c784]/55", "bg-[#E6C48F]/65"];

export function ProfessionalExperience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 mx-auto mt-28 w-full max-w-[1060px] scroll-mt-20 px-6 text-center md:mt-36 lg:mt-44"
    >
      <div className="flex justify-center">
        <h3
          id="experience-heading"
          className="relative isolate px-5 py-2 font-[family-name:var(--font-noto)] text-[20px] font-semibold tracking-[0.06em] text-stone-800 md:text-[26px]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 -z-10 h-9 -translate-y-1/2 rotate-[-1deg] rounded-[48%] bg-[#DBB591]/55"
            style={{ clipPath: "polygon(4% 22%, 96% 12%, 94% 78%, 8% 88%)" }}
          />
          <span className="relative">Professional Experience</span>
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-6 right-6 -z-10 h-1.5 rotate-[1deg] rounded-full bg-[#8d5f35]/20"
          />
        </h3>
      </div>

      <div className="mx-auto mt-10 grid max-w-[460px] grid-cols-1 gap-8 text-left lg:max-w-none lg:grid-cols-3 lg:gap-7">
        {professionalExperience.map((area, index) => (
          <article
            key={area.title}
            className={`relative transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 ${CARD_TILT[index % CARD_TILT.length]}`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 rotate-[-3deg] ${TAPE_COLOR[index % TAPE_COLOR.length]}`}
              style={{ clipPath: "polygon(3% 8%, 97% 0%, 100% 90%, 1% 100%)" }}
            />
            <div className="h-full rounded-[6px] border border-[#dcc7af]/80 bg-[#f8f2e8] px-6 pb-7 pt-8 shadow-[0_14px_30px_rgba(80,52,22,0.14)]">
              <h4 className="m-0 font-[family-name:var(--font-noto)] text-[18px] font-semibold leading-snug tracking-[0.03em] text-[#6f5036] md:text-[19px] lg:min-h-[2.75em]">
                {area.title}
              </h4>
              <ul className="m-0 mt-4 list-none space-y-3 p-0">
                {area.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="relative pl-5 font-[family-name:var(--font-courier-prime)] text-[15px] leading-relaxed text-[#5f5145] md:text-[16px]"
                  >
                    <span aria-hidden="true" className="absolute left-0 top-[0.55em] h-2 w-2 rounded-full bg-[#B8863B]/75" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
