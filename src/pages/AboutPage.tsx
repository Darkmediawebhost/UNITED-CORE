import { motion, useReducedMotion } from "motion/react";
import { aboutContent, homeContent } from "../../content";
import { PageHead } from "../components/PageHead";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { BlueprintLine } from "../components/BlueprintLine";
import { SlantedReveal } from "../components/SlantedReveal";
import { AngledButton } from "../components/AngledButton";

export function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <PageHead title={aboutContent.seo.title} description={aboutContent.seo.description} />

      {/* Dark Hero */}
      <section className="relative overflow-hidden bg-core-black pt-24 pb-14 text-core-white sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <div className="blueprint-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-core-amber">
                <span className="h-[2px] w-7 bg-core-amber" aria-hidden="true" />
                <span>{aboutContent.hero.eyebrow}</span>
              </div>
              <h1 className="font-display-expanded mt-4 text-[clamp(1.5rem,4.2vw,3.9rem)] font-black uppercase leading-[1.04] tracking-[-0.02em] text-core-white sm:leading-[1.02]">
                {aboutContent.hero.heading}
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-core-white/80 sm:mt-6 sm:text-lg">
                {aboutContent.hero.lead}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <AngledButton to="/services" variant="amber" className="w-full sm:w-auto">
                  Explore 8 Divisions
                </AngledButton>
                <AngledButton to="/contact" variant="outline-light" className="w-full sm:w-auto">
                  Get a Quote
                </AngledButton>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <ArchitecturalImage
                src={aboutContent.hero.image}
                alt={aboutContent.hero.imageAlt}
                aspectClass="aspect-[4/3]"
                priority
                clipClass="clip-angle-panel"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="about-story" className="bg-core-white py-14 text-core-black sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <BlueprintLine />
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <SlantedReveal direction="right" className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-steel">
                Who We Are
              </p>
              <h2 className="font-display-expanded mt-3 text-[clamp(1.65rem,2.8vw,2.5rem)] font-extrabold uppercase leading-[1.06] tracking-tight text-core-black">
                {aboutContent.story.heading}
              </h2>
            </SlantedReveal>

            <div className="space-y-5 lg:col-span-6 lg:col-start-7">
              {aboutContent.story.paragraphs.map((p, idx) => (
                <SlantedReveal key={p} delay={idx * 0.08}>
                  <p
                    className={
                      idx === 0
                        ? "text-lg font-medium leading-relaxed text-core-black sm:text-xl"
                        : "text-base leading-relaxed text-steel"
                    }
                  >
                    {p}
                  </p>
                </SlantedReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Split Screen */}
      <section id="about-vision" className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative bg-core-black px-4 py-12 text-core-white sm:px-12 sm:py-24 lg:px-16 lg:py-28">
          <div className="blueprint-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
          <SlantedReveal direction="right" className="relative z-10 mx-auto max-w-xl">
            <span className="inline-block bg-core-amber px-6 py-1.5 font-display-expanded text-xs font-black uppercase tracking-wider text-core-black clip-angle-slash">
              {aboutContent.vision.label}
            </span>
            <h2 className="font-display-expanded mt-4 text-[clamp(1.25rem,2.6vw,2.4rem)] font-extrabold uppercase leading-[1.14] tracking-tight text-core-white sm:mt-6 sm:leading-[1.12]">
              {aboutContent.vision.statement}
            </h2>
          </SlantedReveal>
        </div>

        <div className="bg-core-amber px-4 py-12 text-core-black sm:px-12 sm:py-24 lg:px-16 lg:py-28">
          <SlantedReveal direction="left" delay={0.08} className="mx-auto max-w-xl">
            <span className="inline-block bg-core-black px-6 py-1.5 font-display-expanded text-xs font-black uppercase tracking-wider text-core-white clip-angle-slash">
              {aboutContent.mission.label}
            </span>
            <h2 className="font-display-expanded mt-4 text-[clamp(1.25rem,2.6vw,2.4rem)] font-extrabold uppercase leading-[1.14] tracking-tight text-core-black sm:mt-6 sm:leading-[1.12]">
              {aboutContent.mission.statement}
            </h2>
          </SlantedReveal>
        </div>
      </section>

      {/* Core Values — Stacked Architectural Layers that Build Up on Scroll */}
      <section id="about-values" className="bg-concrete py-14 text-core-black sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <SlantedReveal className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-steel">
                Structural Layers
              </p>
              <h2 className="font-display-expanded mt-3 text-[clamp(1.55rem,3.2vw,2.9rem)] font-extrabold uppercase leading-[1.06] tracking-tight text-core-black sm:leading-[1.04]">
                {aboutContent.valuesHeading}
              </h2>
            </SlantedReveal>
            <SlantedReveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
              <p className="text-sm leading-relaxed text-steel sm:text-base">
                Each project stands on six stacked operational commitments—from material integrity to customer satisfaction.
              </p>
            </SlantedReveal>
          </div>

          <div className="mt-12 space-y-3">
            {aboutContent.values.map((val, idx) => (
              <motion.div
                key={val.number}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative grid grid-cols-1 items-center gap-3.5 bg-core-white px-4 py-5 clip-angle-tr transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md sm:gap-4 sm:px-6 sm:py-6 md:grid-cols-12 md:gap-8 md:px-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-tr-border transition-colors duration-250 group-hover:bg-core-black"
                />
                <div className="flex items-center gap-4 md:col-span-4">
                  <span className="inline-flex h-9 w-14 shrink-0 items-center justify-center bg-core-amber px-2 font-display-expanded text-sm font-black text-core-black tabular-nums clip-angle-slash transition-colors duration-250 group-hover:bg-core-black group-hover:text-core-amber">
                    {val.number}
                  </span>
                  <h3 className="font-display-expanded text-base font-extrabold uppercase tracking-tight text-core-black sm:text-lg">
                    {val.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-steel md:col-span-8 sm:text-base">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about-why" className="bg-core-white py-14 text-core-black sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <SlantedReveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-steel">
              {aboutContent.whyChooseUs.eyebrow}
            </p>
            <h2 className="font-display-expanded mt-3 text-[clamp(1.55rem,3.2vw,2.9rem)] font-extrabold uppercase leading-[1.06] tracking-tight text-core-black sm:leading-[1.04]">
              {aboutContent.whyChooseUs.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-steel sm:text-base">
              {aboutContent.whyChooseUs.lead}
            </p>
          </SlantedReveal>

          <BlueprintLine className="mt-8 sm:mt-10" />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {aboutContent.whyChooseUs.items.map((item, idx) => (
              <SlantedReveal key={item.number} delay={idx * 0.06}>
                <article className="group relative flex h-full flex-col justify-between bg-concrete/45 p-5 clip-angle-tr transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-lg sm:p-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-tr-border transition-colors duration-250 group-hover:bg-core-black"
                  />
                  <div>
                    <span className="font-display-expanded text-sm font-extrabold text-core-black tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="font-display-expanded mt-4 text-base font-extrabold uppercase leading-snug tracking-tight text-core-black">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-steel">
                      {item.description}
                    </p>
                  </div>
                  <div
                    className="mt-6 h-1 w-10 origin-left bg-core-amber clip-angle-slash transition-transform duration-300 group-hover:scale-x-125"
                    aria-hidden="true"
                  />
                </article>
              </SlantedReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-core-black py-12 text-core-white sm:py-20">
        <SlantedReveal className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-4 sm:gap-8 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <h2 className="font-display-expanded text-2xl font-black uppercase tracking-tight text-core-white sm:text-4xl">
              {homeContent.closingCta.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-core-white/75 sm:text-base">
              {homeContent.closingCta.body}
            </p>
          </div>
          <AngledButton to="/contact" variant="amber" className="w-full sm:w-auto">
            Request a Quote
          </AngledButton>
        </SlantedReveal>
      </section>
    </>
  );
}
