import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Phone } from "lucide-react";
import { homeContent, siteConfig } from "../../../content";
import { AngledButton } from "../AngledButton";
import { ArchitecturalImage } from "../ArchitecturalImage";
import { BlueprintLine } from "../BlueprintLine";
import { SectionLabel } from "../SectionLabel";
import { SlantedReveal } from "../SlantedReveal";

export function AboutSummarySection() {
  const shouldReduceMotion = useReducedMotion();
  const { aboutSummary, process } = homeContent;
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = process.stages[activeStageIdx] ?? process.stages[0];

  return (
    <section
      id="level-about"
      className="cv-section relative bg-core-white py-14 text-core-black sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <BlueprintLine />

        {/* Split Company Editorial + Visual (Balanced 2-column stretch) */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <SectionLabel number="03" label="Who We Are" />
              <SlantedReveal delay={0.05}>
                <h2 className="font-display-expanded mt-4 text-[clamp(1.5rem,3.4vw,3rem)] font-black uppercase leading-[1.04] tracking-tight text-core-black sm:leading-[1.03]">
                  {aboutSummary.heading}
                </h2>
              </SlantedReveal>
              <SlantedReveal delay={0.1}>
                <p className="mt-4 text-base font-medium leading-relaxed text-core-black sm:mt-5 sm:text-xl">
                  {aboutSummary.lead}
                </p>
              </SlantedReveal>
              <SlantedReveal delay={0.14}>
                <p className="mt-3.5 text-sm leading-relaxed text-steel sm:mt-4 sm:text-base">
                  {aboutSummary.body}
                </p>
              </SlantedReveal>
            </div>

            <SlantedReveal delay={0.18} distance={14}>
              <div className="mt-7 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <AngledButton to="/about" variant="dark" className="w-full sm:w-auto">
                  About UNITED CORE
                </AngledButton>
                <AngledButton
                  href={siteConfig.topBar.phoneHref}
                  variant="outline-dark"
                  showArrow={false}
                  icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                  className="w-full sm:w-auto"
                >
                  {siteConfig.topBar.phone}
                </AngledButton>
              </div>
            </SlantedReveal>
          </div>

          <SlantedReveal delay={0.1} className="lg:col-span-6">
            <ArchitecturalImage
              src={aboutSummary.image}
              alt={aboutSummary.imageAlt}
              aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto lg:min-h-[380px]"
              clipClass="clip-angle-panel"
            />
          </SlantedReveal>
        </div>

        {/* Vikingkran-Inspired 5-Stage Integrated Delivery Timeline */}
        <SlantedReveal delay={0.08} className="mt-14 border-t border-core-black/15 pt-10 sm:mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-steel">
                {process.eyebrow}
              </p>
              <h3 className="font-display-expanded mt-1.5 text-xl font-extrabold uppercase tracking-tight text-core-black sm:text-2xl">
                {process.heading}
              </h3>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-steel tabular-nums">
              Stage {activeStage.step} of 0{process.stages.length}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Contracting delivery workflow stages"
            className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-5"
          >
            {process.stages.map((stage, idx) => {
              const isSelected = idx === activeStageIdx;
              const isLastOdd = idx === process.stages.length - 1 && process.stages.length % 2 === 1;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`group relative flex flex-col items-start p-3 text-left transition-[background-color,color,transform] duration-200 active:scale-[0.96] clip-angle-tr sm:p-4 ${
                    isLastOdd ? "col-span-2 sm:col-span-1" : ""
                  } ${
                    isSelected
                      ? "bg-core-black text-core-white"
                      : "bg-concrete/60 text-core-black hover:bg-core-amber/25"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-20 clip-angle-tr-border transition-colors ${
                      isSelected ? "bg-core-amber" : "bg-core-black/15"
                    }`}
                  />
                  <span
                    className={`font-display-expanded text-[11px] font-black tracking-wider tabular-nums sm:text-xs ${
                      isSelected ? "text-core-amber" : "text-steel"
                    }`}
                  >
                    STAGE {stage.step}
                  </span>
                  <span className="mt-1 font-display-expanded text-xs font-extrabold uppercase tracking-tight sm:mt-1.5 sm:text-sm lg:text-base">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Engineering Note */}
          <div className="relative mt-4 bg-concrete/45 p-4 clip-angle-tr sm:p-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-core-black/12 clip-angle-tr-border"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.step}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
              >
                <div>
                  <span className="font-display-expanded text-xs font-extrabold uppercase tracking-widest text-steel tabular-nums">
                    {activeStage.step} · {activeStage.title}
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-core-black sm:text-base">
                    {activeStage.summary}
                  </p>
                </div>
                <AngledButton to="/contact" variant="amber" className="w-full shrink-0 !py-2.5 text-xs sm:w-auto">
                  Discuss This Phase
                </AngledButton>
              </motion.div>
            </AnimatePresence>
          </div>
        </SlantedReveal>
      </div>
    </section>
  );
}
