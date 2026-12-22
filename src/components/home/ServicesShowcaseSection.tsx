import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  SlidersHorizontal,
} from "lucide-react";
import { buildWhatsAppUrl, homeContent, serviceCategories } from "../../../content";
import { AngledButton } from "../AngledButton";
import { ArchitecturalImage } from "../ArchitecturalImage";
import { DivisionIcon } from "../DivisionIcon";
import { SectionLabel } from "../SectionLabel";
import { SlantedReveal } from "../SlantedReveal";
import { WhatsAppIcon } from "../WhatsAppIcon";

type ServiceGroupFilter = "all" | "construction" | "finishing" | "mep" | "support";

const FILTER_TABS: { id: ServiceGroupFilter; label: string; slugs: string[] }[] = [
  { id: "all", label: "All 8 Divisions", slugs: serviceCategories.map((s) => s.slug) },
  {
    id: "construction",
    label: "Civil & Maintenance",
    slugs: ["civil-construction", "maintenance-rehabilitation"],
  },
  {
    id: "finishing",
    label: "Finishing & Joinery",
    slugs: ["architectural-finishing", "doors-cabinets-joinery"],
  },
  {
    id: "mep",
    label: "Installations & Utilities",
    slugs: ["specialized-installations", "utility-integration"],
  },
  {
    id: "support",
    label: "Materials & Manpower",
    slugs: ["building-materials", "manpower-equipment"],
  },
];

export function ServicesShowcaseSection() {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<ServiceGroupFilter>("all");
  const [viewMode, setViewMode] = useState<"slider" | "grid">("slider");
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const visibleServices = useMemo(() => {
    const tab = FILTER_TABS.find((t) => t.id === activeFilter) ?? FILTER_TABS[0];
    return serviceCategories.filter((cat) => tab.slugs.includes(cat.slug));
  }, [activeFilter]);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || viewMode !== "slider") return;
    const firstCard = el.querySelector<HTMLElement>("[data-catalog-card]");
    const cardWidth = firstCard ? firstCard.offsetWidth + 16 : Math.max(260, el.clientWidth * 0.85);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (maxScroll > 0 && el.scrollLeft >= maxScroll - 8) {
      setActiveSlideIdx(visibleServices.length - 1);
      return;
    }
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveSlideIdx(Math.max(0, Math.min(idx, visibleServices.length - 1)));
  };

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-catalog-card]");
    const step = firstCard
      ? Math.max(firstCard.offsetWidth + 16, Math.round(el.clientWidth * 0.72))
      : Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="level-services"
      className="cv-section bg-core-white py-14 text-core-black sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Top Catalog Header Row */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-12 lg:items-end">
          <SlantedReveal className="lg:col-span-6">
            <SectionLabel number="01" label="Contracting Catalog" />
            <h2 className="font-display-expanded mt-3.5 text-[clamp(1.6rem,3.6vw,3.2rem)] font-black uppercase leading-[1.04] tracking-tight text-core-black sm:mt-4 sm:leading-[1.03]">
              {homeContent.servicesOverview.heading}
            </h2>
          </SlantedReveal>

          <SlantedReveal delay={0.08} className="lg:col-span-6 lg:text-right">
            <p className="text-sm leading-relaxed text-steel sm:text-base lg:ml-auto lg:max-w-xl">
              {homeContent.servicesOverview.subheading}
            </p>
          </SlantedReveal>
        </div>

        {/* Filter Strip + Carousel Controls Bar */}
        <div className="mt-6 flex flex-col gap-3.5 border-y border-core-black/10 py-3.5 sm:mt-8 sm:gap-4 sm:py-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Group Filter Tabs with subtle right-edge fade cue on mobile */}
          <div className="relative -mx-4 sm:mx-0">
            <div
              role="group"
              aria-label="Filter service divisions"
              className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto scroll-pl-4 px-4 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={(e) => {
                      setActiveFilter(tab.id);
                      setActiveSlideIdx(0);
                      trackRef.current?.scrollTo({ left: 0, behavior: "auto" });
                      e.currentTarget.scrollIntoView({
                        behavior: shouldReduceMotion ? "auto" : "smooth",
                        inline: "center",
                        block: "nearest",
                      });
                    }}
                    aria-pressed={isSelected}
                    className={`group relative min-h-[40px] shrink-0 overflow-hidden pl-3.5 pr-5 py-2 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap clip-angle-tr transition-colors duration-200 active:scale-[0.96] sm:pl-4 sm:pr-6 sm:text-xs ${
                      isSelected
                        ? "text-core-black"
                        : "bg-concrete/70 text-steel hover:text-core-black"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="service-filter-active"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        aria-hidden="true"
                        className="absolute inset-0 bg-core-amber"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 z-20 clip-angle-tr-border transition-colors ${
                        isSelected
                          ? "bg-core-amber"
                          : "bg-core-black/15 group-hover:bg-core-black/35"
                      }`}
                    />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-core-white to-transparent sm:hidden"
            />
          </div>

          {/* Carousel Prev/Next + Grid Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end shrink-0">
            <span className="text-xs font-bold uppercase tracking-wider text-steel tabular-nums">
              {visibleServices.length} Divisions
            </span>

            <div className="flex items-center gap-2">
              {viewMode === "slider" && (
                <>
                  <button
                    type="button"
                    onClick={() => scrollTrack("prev")}
                    aria-label="Scroll catalog left"
                    className="group relative inline-flex h-10 w-10 items-center justify-center bg-concrete text-core-black clip-angle-tr transition-colors hover:bg-core-amber active:scale-[0.96]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-core-black/15 clip-angle-tr-border"
                    />
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTrack("next")}
                    aria-label="Scroll catalog right"
                    className="group relative inline-flex h-10 w-10 items-center justify-center bg-concrete text-core-black clip-angle-tr transition-colors hover:bg-core-amber active:scale-[0.96]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-core-black/15 clip-angle-tr-border"
                    />
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => {
                  setActiveSlideIdx(0);
                  setViewMode((v) => (v === "slider" ? "grid" : "slider"));
                }}
                aria-label={viewMode === "slider" ? "Switch to full grid view" : "Switch to slider view"}
                className="inline-flex h-10 items-center gap-1.5 bg-core-black px-3.5 text-[11px] font-bold uppercase tracking-wider text-core-white whitespace-nowrap clip-angle-tr transition-colors hover:bg-core-amber hover:text-core-black active:scale-[0.96] sm:text-xs"
              >
                {viewMode === "slider" ? (
                  <>
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>All Cards</span>
                  </>
                ) : (
                  <>
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Carousel</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Spec-Driven Catalog Track / Grid */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className={
            viewMode === "slider"
              ? "no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:mt-8 sm:scroll-pl-0 sm:gap-6 sm:px-0 sm:pb-4"
              : "mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4"
          }
        >
          <AnimatePresence mode="popLayout">
            {visibleServices.map((service) => {
              return (
                <motion.article
                  key={service.slug}
                  data-catalog-card=""
                  layout
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative flex flex-col justify-between bg-concrete/45 transition-[transform,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-concrete/80 hover:shadow-xl clip-angle-panel ${
                    viewMode === "slider"
                      ? "w-[86vw] max-w-[340px] shrink-0 snap-start sm:w-[46%] sm:max-w-none lg:w-[31.8%] xl:w-[23.6%]"
                      : "h-full"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-core-black/15 clip-angle-panel-border transition-colors duration-300 group-hover:bg-core-black/45"
                  />

                  {/* Top Media & Division Title */}
                  <div>
                    <Link to={`/services/${service.slug}`} className="block overflow-hidden">
                      <ArchitecturalImage
                        src={service.image}
                        alt={service.imageAlt}
                        aspectClass="aspect-[16/10]"
                        clipClass=""
                        className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                    </Link>

                    <div className="p-4 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-steel tabular-nums">
                          <span className="font-display-expanded font-black text-core-black">
                            {service.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{service.items.length} Scopes</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 items-center justify-center bg-core-white text-core-black clip-angle-tr transition-colors duration-250 group-hover:bg-core-amber"
                        >
                          <DivisionIcon slug={service.slug} className="h-4 w-4" />
                        </span>
                      </div>

                      <h3 className="mt-3 font-display-expanded text-base font-extrabold uppercase leading-snug tracking-tight text-core-black sm:text-lg">
                        <Link
                          to={`/services/${service.slug}`}
                          className="transition-colors hover:text-steel"
                        >
                          {service.title}
                        </Link>
                      </h3>

                      {/* Stacked on mobile for full readability, side-by-side on sm+ */}
                      <dl className="mt-3.5 divide-y divide-core-black/10 border-y border-core-black/10 text-xs sm:mt-4">
                        <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-steel sm:normal-case sm:font-normal sm:tracking-normal sm:text-xs">
                            Focus 01
                          </dt>
                          <dd
                            title={service.items[0]}
                            className="line-clamp-2 font-bold text-core-black sm:line-clamp-1 sm:text-right"
                          >
                            {service.items[0]}
                          </dd>
                        </div>
                        <div className="flex flex-col gap-0.5 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-steel sm:normal-case sm:font-normal sm:tracking-normal sm:text-xs">
                            Focus 02
                          </dt>
                          <dd
                            title={service.items[1] ?? service.tagline}
                            className="line-clamp-2 font-bold text-core-black sm:line-clamp-1 sm:text-right"
                          >
                            {service.items[1] ?? service.tagline}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Card Footer Action Row: Thumb-friendly full-width bar on mobile, inline row on sm+ */}
                  <div className="flex flex-col gap-2 border-t border-core-black/10 bg-core-white/85 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-3.5">
                    <div className="order-2 flex items-center justify-center sm:order-1 sm:justify-start">
                      <Link
                        to={`/services/${service.slug}`}
                        className="group/link inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-core-black transition-colors hover:text-steel"
                      >
                        <span className="sm:hidden">View Division Details</span>
                        <span className="hidden sm:inline">Details</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>

                    <div className="order-1 grid grid-cols-[1fr_auto] items-center gap-2 sm:order-2 sm:flex sm:gap-1.5">
                      <Link
                        to={`/contact?service=${service.slug}`}
                        className="group/btn relative inline-flex min-h-[42px] items-center justify-center overflow-hidden bg-core-amber pl-4 pr-6 py-2 text-xs font-extrabold uppercase tracking-wider text-core-black whitespace-nowrap clip-angle-btn transition-transform duration-200 active:scale-[0.96] sm:min-h-[38px] sm:pl-4 sm:pr-6 sm:py-1.5"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-core-black transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-x-100"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-20 bg-core-amber clip-angle-btn-border transition-colors duration-250 group-hover/btn:bg-core-black"
                        />
                        <span className="relative z-10 transition-colors duration-200 group-hover/btn:text-core-white">
                          Get Quote
                        </span>
                      </Link>
                      <a
                        href={buildWhatsAppUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp about ${service.title}`}
                        title={`WhatsApp about ${service.title}`}
                        className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center border border-core-black/15 bg-core-white text-core-black transition-colors duration-200 hover:border-core-black hover:bg-core-amber active:scale-[0.96] sm:h-[38px] sm:w-[38px]"
                      >
                        <WhatsAppIcon className="h-[19px] w-[19px] sm:h-[18px] sm:w-[18px]" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Mobile Swipe Progress Indicator */}
        {viewMode === "slider" && visibleServices.length > 1 && (
          <div className="mt-2 flex items-center justify-between gap-3 sm:hidden">
            <span className="font-display-expanded text-[11px] font-bold uppercase tracking-wider text-steel tabular-nums">
              {String(activeSlideIdx + 1).padStart(2, "0")} / {String(visibleServices.length).padStart(2, "0")}
            </span>
            <div className="relative h-[2px] flex-1 overflow-hidden bg-core-black/12">
              <div
                style={{
                  transform: `scaleX(${(activeSlideIdx + 1) / visibleServices.length})`,
                }}
                className="h-full origin-left bg-core-amber transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-steel">
              Swipe
            </span>
          </div>
        )}

        {/* Bottom Catalog Link Bar */}
        <SlantedReveal delay={0.06}>
          <div className="mt-8 flex flex-col gap-4 border-t border-core-black/10 pt-6 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pt-8">
            <p className="text-sm text-steel">
              Looking for full technical scope checklists across all 8 contracting divisions?
            </p>
            <div className="grid w-full grid-cols-1 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
              <AngledButton to="/services" variant="dark" className="w-full sm:w-auto">
                View All 8 Services
              </AngledButton>
              <AngledButton to="/contact" variant="amber" className="w-full sm:w-auto">
                Request Full Quote
              </AngledButton>
            </div>
          </div>
        </SlantedReveal>
      </div>
    </section>
  );
}
