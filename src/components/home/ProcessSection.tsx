import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { homeContent } from "../../../content";
import { BlueprintLine } from "../BlueprintLine";

export function ProcessSection() {
  const shouldReduceMotion = useReducedMotion();
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const { process } = homeContent;

  const { scrollYProgress } = useScroll({
    target: trackWrapperRef,
    offset: ["start start", "end end"],
  });

  const translateX = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="level-process"
      className="relative bg-core-black text-core-white"
    >
      <div className="blueprint-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Mobile & Reduced Motion: Vertical Structural Timeline */}
      <div className={`relative z-10 mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-24 ${shouldReduceMotion ? "block" : "lg:hidden"}`}>
        <p className="text-xs font-bold uppercase tracking-widest text-core-amber">
          {process.eyebrow}
        </p>
        <h2 className="font-display-expanded mt-3 text-[clamp(1.75rem,3.5vw,3rem)] font-extrabold uppercase leading-[1.04] tracking-tight text-core-white">
          {process.heading}
        </h2>

        <div className="mt-12 border-l border-core-white/20 pl-6 sm:pl-8">
          <ol className="space-y-10">
            {process.stages.map((stage) => (
              <li key={stage.step} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 block h-3 w-3 bg-core-amber sm:-left-[39px]"
                />
                <span className="font-display-expanded text-xs font-bold tracking-widest text-core-amber tabular-nums">
                  STAGE {stage.step}
                </span>
                <h3 className="font-display-expanded mt-1.5 text-xl font-extrabold uppercase text-core-white">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-core-white/75">
                  {stage.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Desktop: Horizontal Pinned Scroll */}
      {!shouldReduceMotion && (
        <div ref={trackWrapperRef} className="relative z-10 hidden h-[240vh] lg:block">
          <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden px-12 py-24">
            <div className="mx-auto w-full max-w-[1440px]">
              <div className="flex items-end justify-between gap-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-core-amber">
                    {process.eyebrow}
                  </p>
                  <h2 className="font-display-expanded mt-3 text-[clamp(2rem,3.4vw,3.15rem)] font-extrabold uppercase leading-[1.02] tracking-tight text-core-white">
                    {process.heading}
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-core-white/70">
                  Five coordinated contracting phases taking every project from initial consultation through handover and maintenance.
                </p>
              </div>
              <BlueprintLine dark className="mt-8" />
            </div>

            <div className="mx-auto w-full max-w-[1440px] overflow-hidden py-8">
              <motion.ol
                style={{ x: translateX }}
                className="flex w-[195%] gap-8 will-change-transform"
              >
                {process.stages.map((stage) => (
                  <li
                    key={stage.step}
                    className="flex w-[22%] shrink-0 flex-col justify-between border border-core-white/15 bg-core-white/[0.03] p-8 clip-angle-panel"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-display-expanded text-3xl font-black text-core-amber tabular-nums">
                          {stage.step}
                        </span>
                        <span className="h-px flex-1 bg-core-white/15" aria-hidden="true" />
                      </div>
                      <h3 className="font-display-expanded mt-8 text-2xl font-extrabold uppercase tracking-tight text-core-white">
                        {stage.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-core-white/75">
                        {stage.summary}
                      </p>
                    </div>

                    <div className="mt-10 h-1 w-14 bg-core-amber clip-angle-slash" aria-hidden="true" />
                  </li>
                ))}
              </motion.ol>
            </div>

            <div className="mx-auto w-full max-w-[1440px]">
              <div className="h-[2px] w-full bg-core-white/15">
                <motion.div
                  style={{ scaleX: progressScale, transformOrigin: "left center" }}
                  className="h-full w-full bg-core-amber"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
