import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  clientLogos,
  galleryItems,
  homeFaqs,
  projects,
  statistics,
  teamMembers,
} from "../../../content";
import { ArchitecturalImage } from "../ArchitecturalImage";
import { BlueprintLine } from "../BlueprintLine";
import { SectionLabel } from "../SectionLabel";
import { SlantedReveal } from "../SlantedReveal";

function CountUpValue({ target, suffix = "" }: { target: number; suffix?: string }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(target);
      return;
    }
    if (!inView) return;

    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/** 5. Large photo with caption & four-figure statistics row (stats hidden if empty) */
export function FeaturePhotoAndStatsSection() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section ref={containerRef} className="bg-core-black py-12 text-core-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SlantedReveal>
          <figure className="relative">
            <div className="aspect-[16/10] overflow-hidden bg-core-black clip-angle-panel sm:aspect-[21/9]">
              <motion.img
                src="/src/assets/images/service_civil_works_1797237439373.jpg"
                alt="UNITED CORE civil engineering foundation, reinforced concrete, and multidisciplinary site operations"
                loading="lazy"
                decoding="async"
                style={shouldReduceMotion ? undefined : { y: imageY, scale: 1.1 }}
                className="h-full w-full object-cover will-change-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <figcaption className="mt-4 flex flex-col gap-2 border-t border-core-white/15 pt-4 text-xs text-core-white/75 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-semibold text-core-white">
                UNITED CORE — General Contracting &amp; Integrated Construction Solutions
              </span>
              <span>Residential · Commercial · Industrial · Infrastructure</span>
            </figcaption>
          </figure>
        </SlantedReveal>

        {statistics.length > 0 && (
          <div className="mt-10 grid grid-cols-2 gap-3 border-t border-core-white/15 pt-8 sm:mt-12 sm:gap-6 sm:pt-10 lg:grid-cols-4">
            {statistics.slice(0, 4).map((stat) => (
              <div key={stat.id} className="border border-core-white/15 bg-core-white/[0.03] p-4 clip-angle-tr sm:p-6">
                <div className="font-display-expanded text-2xl font-black text-core-amber sm:text-4xl">
                  <CountUpValue target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-core-white/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/** 8. Completed and Ongoing Projects (hidden when empty) */
export function HomeProjectsSection() {
  if (projects.length === 0) return null;

  return (
    <section id="level-projects" className="bg-core-white py-20 text-core-black sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel number="06" label="Project Portfolio" />
            <h2 className="font-display-expanded mt-3 text-[clamp(1.85rem,3.3vw,3rem)] font-extrabold uppercase leading-[1.03] tracking-tight text-core-black">
              Completed &amp; Ongoing Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-core-black underline"
          >
            <span>Explore More</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <BlueprintLine className="mt-8" />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 6).map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between border border-core-black/15 bg-concrete/35 clip-angle-panel"
            >
              <div>
                <ArchitecturalImage
                  src={project.image}
                  alt={project.imageAlt}
                  aspectClass="aspect-[16/10]"
                  clipClass=""
                />
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 border-b border-core-black/10 pb-3">
                    <span
                      className={`px-5 py-1.5 text-[11px] font-bold uppercase tracking-wider clip-angle-slash ${
                        project.status === "completed"
                          ? "bg-core-black text-core-white"
                          : "bg-core-amber text-core-black"
                      }`}
                    >
                      {project.status}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-steel">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.location}</span>
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-steel">
                    {project.client}
                  </p>
                  <h3 className="font-display-expanded mt-1.5 text-lg font-extrabold uppercase text-core-black">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-steel">{project.summary}</p>
                </div>
              </div>
              <div className="border-t border-core-black/15 bg-core-white px-6 py-4">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-core-black hover:text-steel"
                >
                  <span>Explore More</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 9. Team Cards with initials fallback (hidden when empty) */
export function TeamSection() {
  if (teamMembers.length === 0) return null;

  const getInitials = (name: string) =>
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

  return (
    <section className="bg-concrete py-20 text-core-black sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionLabel number="07" label="Leadership & Engineering" />
        <h2 className="font-display-expanded mt-3 text-[clamp(1.85rem,3.3vw,3rem)] font-extrabold uppercase leading-[1.03] tracking-tight text-core-black">
          Our Team
        </h2>

        <BlueprintLine className="mt-8" />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <article
              key={member.id}
              className="border border-core-black/15 bg-core-white p-6 clip-angle-panel"
            >
              <div className="mb-5 aspect-square w-full overflow-hidden bg-core-black text-core-amber clip-angle-tr">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display-expanded text-3xl font-black">
                    {getInitials(member.name)}
                  </div>
                )}
              </div>
              <h3 className="font-display-expanded text-lg font-extrabold uppercase text-core-black">
                {member.name}
              </h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-steel">
                {member.role}
              </p>
              {member.bio && <p className="mt-3 text-sm text-steel">{member.bio}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 10. Client Logos Looping Marquee (hidden when empty, pauses on hover) */
export function ClientMarqueeSection() {
  const shouldReduceMotion = useReducedMotion();
  if (clientLogos.length === 0) return null;

  return (
    <section className="border-y border-core-black/15 bg-core-white py-16 text-core-black">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionLabel number="08" label="Clients & Partners" />
        <h2 className="font-display-expanded mt-3 text-2xl font-extrabold uppercase tracking-tight text-core-black">
          Trusted By Organizations
        </h2>
      </div>

      <div className="group mt-10 overflow-hidden">
        {shouldReduceMotion ? (
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-8 lg:grid-cols-6 lg:px-12">
            {clientLogos.map((client) => (
              <div
                key={client.id}
                className="flex h-20 items-center justify-center border border-core-black/10 bg-concrete/40 p-4"
              >
                <img
                  src={client.logoUrl}
                  alt={client.name}
                  className="max-h-12 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-8 group-hover:[animation-play-state:paused]">
            {[...clientLogos, ...clientLogos].map((client, idx) => (
              <div
                key={`${client.id}-${idx}`}
                className="flex h-20 w-48 shrink-0 items-center justify-center border border-core-black/10 bg-concrete/40 p-4 clip-angle-tr"
              >
                <img
                  src={client.logoUrl}
                  alt={client.name}
                  className="max-h-12 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/** 11. Photo Gallery with Full-Screen Lightbox (hidden when empty) */
export function PhotoGallerySection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") setActiveIdx((prev) => (prev === null ? null : (prev + 1) % galleryItems.length));
      if (e.key === "ArrowLeft")
        setActiveIdx((prev) => (prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx]);

  if (galleryItems.length === 0) return null;

  const activeItem = activeIdx !== null ? galleryItems[activeIdx] : null;

  return (
    <section className="bg-concrete py-20 text-core-black sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <SectionLabel number="09" label="Site Gallery" />
        <h2 className="font-display-expanded mt-3 text-[clamp(1.85rem,3.3vw,3rem)] font-extrabold uppercase leading-[1.03] tracking-tight text-core-black">
          Field Operations Gallery
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative overflow-hidden text-left clip-angle-panel"
            >
              <ArchitecturalImage
                src={item.src}
                alt={item.alt}
                aspectClass="aspect-[4/3]"
                clipClass=""
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="mt-2 block text-xs font-semibold text-core-black">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeItem && activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-core-black/95 p-4 text-core-white sm:p-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-core-amber tabular-nums">
              {activeIdx + 1} / {galleryItems.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close gallery lightbox"
              className="inline-flex h-10 w-10 items-center justify-center bg-core-white/10 text-core-white hover:bg-core-amber hover:text-core-black"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="my-auto flex items-center justify-center gap-2 sm:gap-4">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => setActiveIdx((activeIdx - 1 + galleryItems.length) % galleryItems.length)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-core-white/10 text-core-white hover:bg-core-amber hover:text-core-black sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[70vh] min-w-0 max-w-full object-contain sm:max-h-[75vh]"
              referrerPolicy="no-referrer"
            />
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => setActiveIdx((activeIdx + 1) % galleryItems.length)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-core-white/10 text-core-white hover:bg-core-amber hover:text-core-black sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-center text-sm text-core-white/85">{activeItem.caption}</p>
        </div>
      )}
    </section>
  );
}

/** 12. FAQ Accordion (strictly grounded in Section 6 facts) */
export function HomeFaqSection() {
  const shouldReduceMotion = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="level-faq" className="cv-section bg-concrete py-14 text-core-black sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <SlantedReveal className="lg:col-span-4">
            <SectionLabel number="05" label="Information" />
            <h2 className="font-display-expanded mt-3 text-[clamp(1.5rem,3vw,2.6rem)] font-extrabold uppercase leading-[1.06] tracking-tight text-core-black sm:leading-[1.05]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-steel">
              Clear answers covering our eight contracting divisions, project sectors, materials supply, and inquiry process.
            </p>
          </SlantedReveal>

          <SlantedReveal delay={0.08} className="relative divide-y divide-core-black/15 bg-core-white px-4 clip-angle-panel sm:px-8 lg:col-span-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-panel-border"
            />
            {homeFaqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <motion.div
                  key={faq.question}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.42, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors"
                  >
                    <span className="font-display-expanded text-sm font-extrabold uppercase tracking-tight text-core-black transition-colors group-hover:text-steel sm:text-base">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center transition-colors duration-200 clip-angle-tr ${
                        isOpen
                          ? "bg-core-amber text-core-black"
                          : "bg-concrete text-core-black group-hover:bg-core-amber"
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="faq-body"
                        initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-0 text-sm leading-relaxed text-steel sm:pr-8 sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </SlantedReveal>
        </div>
      </div>
    </section>
  );
}
