import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { aboutContent, homeContent } from "../../../content";
import { AngledButton } from "../AngledButton";
import { ArchitecturalImage } from "../ArchitecturalImage";
import { BlueprintLine } from "../BlueprintLine";
import { SectionLabel } from "../SectionLabel";
import { SlantedReveal } from "../SlantedReveal";

const SECTOR_IMAGES: Record<string, { src: string; alt: string }> = {
  "01": {
    src: "/src/assets/images/service_doors_joinery_1797237439324.jpg",
    alt: "Custom solid wood joinery, cabinetry, and architectural finishes for residential projects",
  },
  "02": {
    src: "/src/assets/images/service_architectural_finishing_1797237440082.jpg",
    alt: "Commercial lobby with marble stonework, gypsum ceiling, and glass partitions",
  },
  "03": {
    src: "/src/assets/images/service_materials_manpower_1797237440821.jpg",
    alt: "Industrial structural steelwork and coordinated site logistics",
  },
  "04": {
    src: "/src/assets/images/service_civil_works_1797237439373.jpg",
    alt: "Heavy civil construction site with reinforced concrete and infrastructure foundations",
  },
};

/** Vikingkran SEC 3 style: Dark Engineering Reputation & Standards Statement Band */
export function ReputationBandSection() {
  const pillars = aboutContent.whyChooseUs.items.slice(0, 3);

  return (
    <section className="cv-section relative overflow-hidden bg-core-black py-14 text-core-white sm:py-24 lg:py-28">
      <div className="blueprint-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Editorial Authority */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <SectionLabel number="02" label="Engineering Standards" dark />
              <SlantedReveal delay={0.05}>
                <h2 className="font-display-expanded mt-4 text-[clamp(1.4rem,3.6vw,3.15rem)] font-black uppercase leading-[1.06] tracking-tight text-core-white sm:leading-[1.04]">
                  {aboutContent.mission.statement}
                </h2>
              </SlantedReveal>
              <SlantedReveal delay={0.1}>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-core-white/75 sm:text-base">
                  {aboutContent.vision.statement}
                </p>
              </SlantedReveal>
            </div>

            {/* 3 Structured Engineering Commitments */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-core-white/15 pt-8 sm:grid-cols-3">
              {pillars.map((pillar, idx) => (
                <SlantedReveal key={pillar.number} delay={0.08 + idx * 0.06} distance={16} className="h-full">
                  <div className="relative h-full bg-core-white/[0.03] p-4 clip-angle-tr transition-colors duration-250 hover:bg-core-white/[0.06] sm:p-5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 bg-core-white/15 clip-angle-tr-border"
                    />
                    <span className="font-display-expanded text-xs font-black text-core-amber tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="font-display-expanded mt-2 text-sm font-extrabold uppercase tracking-tight text-core-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-core-white/70">
                      {pillar.description}
                    </p>
                  </div>
                </SlantedReveal>
              ))}
            </div>
          </div>

          {/* Right Framed Engineering Photo + Actions */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <ArchitecturalImage
              src="/src/assets/images/service_mep_utilities_1797237439590.jpg"
              alt="Coordinated electrical distribution, HVAC ductwork, and specialized installation works"
              aspectClass="aspect-[4/3] lg:flex-1 lg:aspect-auto"
              clipClass="clip-angle-panel"
            />
            <SlantedReveal delay={0.14} distance={14}>
              <div className="flex flex-col gap-3 border-t border-core-white/15 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-core-white/70">
                  Single-Source Coordination
                </span>
                <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap">
                  <AngledButton to="/about" variant="amber" className="w-full !py-2.5 text-xs sm:w-auto">
                    Our Standards
                  </AngledButton>
                  <AngledButton to="/contact" variant="outline-light" className="w-full !py-2.5 text-xs sm:w-auto">
                    Get a Quote
                  </AngledButton>
                </div>
              </div>
            </SlantedReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Vikingkran SEC 6 style: Built Across Every Sector (4-Sector Showcase) */
export function SectorsShowcaseSection() {
  const { sectors } = homeContent;

  return (
    <section
      id="level-sectors"
      className="cv-section border-t border-core-black/10 bg-concrete py-14 text-core-black sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <SlantedReveal className="lg:col-span-6">
            <SectionLabel number="04" label={sectors.eyebrow} />
            <h2 className="font-display-expanded mt-4 text-[clamp(1.5rem,3.4vw,3rem)] font-black uppercase leading-[1.05] tracking-tight text-core-black sm:leading-[1.04]">
              {sectors.heading}
            </h2>
          </SlantedReveal>
          <SlantedReveal delay={0.08} className="lg:col-span-6 lg:text-right">
            <p className="text-sm leading-relaxed text-steel sm:text-base lg:ml-auto lg:max-w-xl">
              {sectors.lead}
            </p>
          </SlantedReveal>
        </div>

        <BlueprintLine className="mt-8" />

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {sectors.items.map((sector, idx) => {
            const media = SECTOR_IMAGES[sector.number] ?? SECTOR_IMAGES["04"];
            return (
              <SlantedReveal key={sector.number} delay={idx * 0.06}>
                <article className="group relative grid h-full grid-cols-1 overflow-hidden bg-core-white transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-xl clip-angle-panel sm:grid-cols-12">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-panel-border transition-colors duration-300 group-hover:bg-core-black/45"
                  />

                  <div className="overflow-hidden sm:col-span-5">
                    <ArchitecturalImage
                      src={media.src}
                      alt={media.alt}
                      aspectClass="aspect-[16/10] sm:h-full sm:aspect-auto"
                      clipClass=""
                      className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-4 sm:col-span-7 sm:p-7">
                    <div>
                      <span className="font-display-expanded text-xs font-black tracking-wider text-steel tabular-nums">
                        SECTOR {sector.number}
                      </span>
                      <h3 className="font-display-expanded mt-2 text-lg font-extrabold uppercase tracking-tight text-core-black sm:text-xl">
                        {sector.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-steel">
                        {sector.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-core-black/10 pt-4 sm:mt-6 sm:gap-3">
                      <Link
                        to="/projects"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-core-black transition-colors hover:text-steel"
                      >
                        <span>Sector Scope</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        to="/contact"
                        className="text-xs font-bold uppercase tracking-wider text-steel transition-colors hover:text-core-black hover:underline"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </article>
              </SlantedReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
