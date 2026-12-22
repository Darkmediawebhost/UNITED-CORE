import { CSSProperties, KeyboardEvent, TouchEvent, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { buildWhatsAppUrl, homeContent, siteConfig } from "../../../content";
import { AngledButton } from "../AngledButton";
import { WhatsAppIcon } from "../WhatsAppIcon";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const SLIDE_DURATION_MS = 6500;

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const remainingRef = useRef<number>(SLIDE_DURATION_MS);
  const lastTickRef = useRef<number>(0);

  const { slides } = homeContent.hero;
  const totalSlides = slides.length;

  const [[activeIndex, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [cycleKey, setCycleKey] = useState(0);

  const isPaused =
    userPaused || hoverPaused || tabHidden || Boolean(shouldReduceMotion) || totalSlides <= 1;

  const activeSlide = slides[activeIndex] ?? slides[0];
  const nextIndex = (activeIndex + 1) % totalSlides;
  const nextSlide = slides[nextIndex] ?? slides[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  const goToSlide = useCallback(
    (targetIndex: number, explicitDir?: number) => {
      if (totalSlides <= 0) return;
      const normalized = ((targetIndex % totalSlides) + totalSlides) % totalSlides;
      if (normalized === activeIndex && explicitDir === undefined) return;
      const nextDir = explicitDir ?? (normalized > activeIndex ? 1 : -1);
      remainingRef.current = SLIDE_DURATION_MS;
      lastTickRef.current = performance.now();
      setSlideState([normalized, nextDir]);
      setCycleKey((k) => k + 1);
    },
    [activeIndex, totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1, 1);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1, -1);
  }, [activeIndex, goToSlide]);

  // Pause auto-advance when browser tab loses visibility
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Synced auto-advance timer that pauses cleanly and resumes from remaining time
  useEffect(() => {
    if (isPaused) return;
    lastTickRef.current = performance.now();
    const timer = window.setTimeout(() => {
      remainingRef.current = SLIDE_DURATION_MS;
      setSlideState(([prev]) => [(prev + 1) % totalSlides, 1]);
      setCycleKey((k) => k + 1);
    }, Math.max(0, remainingRef.current));

    return () => {
      window.clearTimeout(timer);
      const elapsed = performance.now() - lastTickRef.current;
      remainingRef.current = Math.max(0, remainingRef.current - elapsed);
    };
  }, [activeIndex, cycleKey, isPaused, totalSlides]);

  // Preload all slide images once so every jump and crossfade is instant
  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, [slides]);

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const deltaX = touchStartXRef.current - endX;
    const deltaY = touchStartYRef.current - endY;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    // Only trigger slide change on deliberate horizontal swipe
    if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX > 0) handleNext();
      else handlePrev();
    }
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id="level-ground"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="UNITED CORE featured contracting divisions"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-core-black pt-16 text-core-white lg:pt-[74px]"
    >
      {/* Full-Bleed Architectural Panorama with Directional Slide + Continuous Ken Burns Zoom */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: bgY }}
          className="absolute inset-0 will-change-transform"
        >
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={activeSlide.id}
              custom={direction}
              initial={
                shouldReduceMotion
                  ? { opacity: 0.92 }
                  : { opacity: 0, x: direction > 0 ? "4%" : "-4%", scale: 1.04 }
              }
              animate={{ opacity: 0.94, x: "0%", scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? "-3%" : "3%", scale: 1.02 }
              }
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.9, ease: EASE_OUT }}
              className="absolute inset-0 will-change-transform"
            >
              {!failedImages[activeSlide.id] ? (
                <img
                  key={`kb-${activeSlide.id}-${cycleKey}`}
                  src={activeSlide.image}
                  alt={activeSlide.imageAlt}
                  loading={activeIndex === 0 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={activeIndex === 0 ? "high" : "auto"}
                  onError={() => markImageFailed(activeSlide.id)}
                  style={
                    {
                      "--hero-duration": `${SLIDE_DURATION_MS}ms`,
                      animationPlayState: isPaused ? "paused" : "running",
                    } as CSSProperties
                  }
                  className="hero-ken-burns h-full w-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="blueprint-grid-dark h-full w-full bg-core-black" />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Measured Directional Contrast Scrims + Subtle Blueprint Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-core-black via-core-black/52 to-core-black/42" />
        <div className="absolute inset-0 bg-gradient-to-r from-core-black/92 via-core-black/48 to-core-black/22" />
        <div className="blueprint-grid-dark absolute inset-0 opacity-20" />
      </div>

      {/* Main Focal Content Stage */}
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 pt-8 pb-6 sm:px-8 sm:py-12 lg:px-12 lg:py-16"
      >
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Dominant Left Column: Big Editorial Lockup */}
          <div className="lg:col-span-8">
            {/* Animated Kicker with Drawing Amber Rule & Rolling Slide Index */}
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={`${activeSlide.id}-kicker`}
                custom={direction}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: direction * 18 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: direction * -14 }
                }
                transition={{ duration: 0.36, ease: EASE_OUT }}
                className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-core-amber sm:gap-3 sm:text-xs"
              >
                <motion.span
                  initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, ease: EASE_OUT }}
                  style={{ transformOrigin: "left center" }}
                  className="block h-[2px] w-8 shrink-0 bg-core-amber sm:w-12"
                  aria-hidden="true"
                />
                <span className="font-display-expanded tabular-nums">{activeSlide.number}</span>
                <span className="text-core-white/40" aria-hidden="true">
                  /
                </span>
                <span className="text-core-white/95">{activeSlide.label}</span>
              </motion.div>
            </AnimatePresence>

            {/* Monumental Headline with Directional Masked Line Reveal */}
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.h1
                key={activeSlide.id}
                custom={direction}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
                className="font-display-expanded mt-4 max-w-5xl text-[clamp(1.75rem,5.6vw,5.25rem)] font-black uppercase leading-[1.02] tracking-[-0.025em] text-core-white sm:mt-5 sm:leading-[1.0]"
              >
                {activeSlide.headlineLines.map((line, idx) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <motion.span
                      className="block"
                      initial={
                        shouldReduceMotion
                          ? { y: 0, opacity: 1 }
                          : { y: "105%", x: direction * 14, opacity: 0 }
                      }
                      animate={{ y: "0%", x: 0, opacity: 1 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.15 : 0.62,
                        delay: shouldReduceMotion ? 0 : idx * 0.085,
                        ease: EASE_OUT,
                      }}
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </motion.h1>
            </AnimatePresence>

            {/* Concise Value Lead */}
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.p
                key={`${activeSlide.id}-lead`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : 0.12, ease: EASE_OUT }}
                className="mt-4 max-w-2xl text-sm leading-relaxed text-core-white/88 sm:mt-6 sm:text-base lg:text-xl"
              >
                {activeSlide.subheadline}
              </motion.p>
            </AnimatePresence>

            {/* Responsive Action Group: Crisp Full-Width Rows on Mobile, Inline Row on sm+ */}
            <motion.div
              key={`${activeSlide.id}-cta`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.16, ease: EASE_OUT }}
              className="mt-6 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <div className="grid grid-cols-[1fr_auto] gap-2.5 sm:contents">
                <AngledButton
                  to={siteConfig.primaryCta.href}
                  variant="amber"
                  className="w-full !min-h-[48px] !pl-5 !pr-7 text-xs sm:w-auto sm:!min-h-[50px] sm:!pl-7 sm:!pr-9 sm:text-sm"
                >
                  {siteConfig.primaryCta.label}
                </AngledButton>
                <a
                  href={buildWhatsAppUrl(activeSlide.label)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat on WhatsApp about ${activeSlide.label}`}
                  title="WhatsApp Inquiry"
                  className="hero-glass hero-border-gradient inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center text-core-white transition-all duration-200 hover:bg-core-amber hover:bg-none hover:text-core-black active:scale-95 sm:order-3 sm:h-[50px] sm:w-[50px]"
                >
                  <WhatsAppIcon className="h-[20px] w-[20px]" />
                </a>
              </div>

              <AngledButton
                to={activeSlide.ctaHref}
                variant="outline-light"
                className="w-full !min-h-[48px] !pl-5 !pr-7 text-xs sm:order-2 sm:w-auto sm:!min-h-[50px] sm:!pl-7 sm:!pr-9 sm:text-sm"
              >
                {activeSlide.ctaLabel}
              </AngledButton>
            </motion.div>
          </div>

          {/* Right Column: Frosted Dark Glass "Up Next" Slider Card (Desktop lg+) */}
          <div className="hidden lg:col-span-4 lg:flex lg:flex-col lg:items-end lg:gap-4">
            <div className="hero-glass hero-border-gradient w-full max-w-[390px] p-6">
              {/* Top Row: Rolling Slide Counter + Controls */}
              <div className="flex items-center justify-between gap-3 border-b border-core-white/12 pb-4">
                <div className="flex items-baseline gap-1.5 font-display-expanded text-xs font-bold uppercase tracking-[0.16em] text-core-white/80 tabular-nums">
                  <span>Slide</span>
                  <span className="relative inline-flex h-5 w-6 overflow-hidden align-middle text-core-amber">
                    <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                      <motion.span
                        key={activeSlide.number}
                        initial={
                          shouldReduceMotion ? { y: 0, opacity: 1 } : { y: direction * 18, opacity: 0 }
                        }
                        animate={{ y: 0, opacity: 1 }}
                        exit={
                          shouldReduceMotion ? { opacity: 0 } : { y: direction * -18, opacity: 0 }
                        }
                        transition={{ duration: 0.34, ease: EASE_OUT }}
                        className="inline-block font-black"
                      >
                        {activeSlide.number}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="text-core-white/40">/</span>
                  <span>0{totalSlides}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous hero slide"
                    className="inline-flex h-9 w-9 items-center justify-center border border-core-white/15 bg-core-white/[0.04] text-core-white transition-colors duration-150 hover:border-core-amber hover:bg-core-amber hover:text-core-black active:scale-95"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserPaused((p) => !p)}
                    aria-label={userPaused ? "Resume slideshow" : "Pause slideshow"}
                    aria-pressed={userPaused}
                    title={userPaused ? "Resume slideshow" : "Pause slideshow"}
                    className="inline-flex h-9 w-9 items-center justify-center border border-core-white/15 bg-core-white/[0.04] text-core-white transition-colors duration-150 hover:border-core-amber hover:bg-core-amber hover:text-core-black active:scale-95"
                  >
                    {userPaused ? (
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next hero slide"
                    className="inline-flex h-9 w-9 items-center justify-center border border-core-white/15 bg-core-white/[0.04] text-core-white transition-colors duration-150 hover:border-core-amber hover:bg-core-amber hover:text-core-black active:scale-95"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Animated Next Slide Preview Button */}
              <button
                type="button"
                onClick={handleNext}
                className="group mt-5 flex w-full items-center gap-4 text-left"
              >
                <div className="relative h-24 w-32 shrink-0 overflow-hidden bg-core-black clip-angle-tr">
                  <AnimatePresence initial={false} mode="sync">
                    <motion.div
                      key={nextSlide.id}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      className="absolute inset-0"
                    >
                      {!failedImages[nextSlide.id] ? (
                        <img
                          src={nextSlide.image}
                          alt={nextSlide.imageAlt}
                          loading="eager"
                          decoding="async"
                          onError={() => markImageFailed(nextSlide.id)}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="blueprint-grid-dark h-full w-full bg-core-black" />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="min-w-0 flex-1">
                  <AnimatePresence initial={false} mode="wait">
                    <motion.div
                      key={`${nextSlide.id}-preview-meta`}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                    >
                      <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-core-amber tabular-nums">
                        Up Next · {nextSlide.number}
                      </span>
                      <p className="font-display-expanded mt-1 line-clamp-2 text-sm font-extrabold uppercase leading-snug tracking-tight text-core-white">
                        {nextSlide.label}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-core-white/75 transition-colors group-hover:text-core-amber">
                        <span>Advance Slide</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </button>

              {/* Quiet Division Link Footer */}
              <div className="mt-5 flex items-center justify-between gap-2 border-t border-core-white/12 pt-4 text-[11px] text-core-white/70">
                <span>8 Divisions · Turnkey Delivery</span>
                <Link
                  to="/services"
                  className="font-bold uppercase tracking-wider text-core-white transition-colors hover:text-core-amber"
                >
                  All Services
                </Link>
              </div>
            </div>
          </div>
          {/* Mobile & Tablet Compact Slide Controls (Desktop controls live in the glass preview card) */}
          <div className="flex items-center justify-between gap-3 border-t border-core-white/15 pt-4 lg:hidden">
            <div className="flex min-w-0 items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <span className="font-display-expanded text-core-amber tabular-nums">
                {activeSlide.number}
              </span>
              <span className="text-core-white/40" aria-hidden="true">
                /
              </span>
              <span className="font-display-expanded text-core-white/75 tabular-nums">
                0{totalSlides}
              </span>
              <span className="ml-2 hidden truncate text-core-white/85 sm:inline">
                {activeSlide.label}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous hero slide"
                className="inline-flex h-10 w-10 items-center justify-center border border-core-white/20 bg-core-white/[0.06] text-core-white transition-colors active:bg-core-amber active:text-core-black"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Resume slideshow" : "Pause slideshow"}
                aria-pressed={userPaused}
                className="inline-flex h-10 w-10 items-center justify-center border border-core-white/20 bg-core-white/[0.06] text-core-white transition-colors active:bg-core-amber active:text-core-black"
              >
                {userPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next hero slide"
                className="inline-flex h-10 w-10 items-center justify-center border border-core-white/20 bg-core-white/[0.06] text-core-white transition-colors active:bg-core-amber active:text-core-black"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
