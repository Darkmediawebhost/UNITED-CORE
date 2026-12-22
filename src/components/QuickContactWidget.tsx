import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { buildWhatsAppUrl } from "../../content";
import { scrollToPosition } from "../lib/lenis";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function QuickContactWidget() {
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const [atTop, setAtTop] = useState(true);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextAtTop = y <= 60;
      const nextAtBottom = docHeight > 0 && docHeight - y <= 60;
      setAtTop((prev) => (prev === nextAtTop ? prev : nextAtTop));
      setAtBottom((prev) => (prev === nextAtBottom ? prev : nextAtBottom));
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const handleScrollTop = () => {
    scrollToPosition(0, false);
  };

  const handleScrollBottom = () => {
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    scrollToPosition(maxScroll, false);
  };

  return (
    <div
      className="fixed right-3.5 z-30 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6"
      style={{ bottom: "max(0.875rem, env(safe-area-inset-bottom, 0px))" }}
    >
      {/* Compact Top & Bottom Page Scroll Controls */}
      <div
        role="group"
        aria-label="Page scroll controls"
        className="relative flex items-center overflow-hidden bg-core-black/95 text-core-white shadow-xl backdrop-blur-sm clip-angle-tr"
      >
        {/* Live horizontal scroll progress bar along top edge */}
        <span
          ref={progressRef}
          aria-hidden="true"
          style={{ transform: "scaleX(0)" }}
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-core-amber"
        />

        {/* Scroll to Top */}
        <button
          type="button"
          onClick={handleScrollTop}
          disabled={atTop}
          aria-label="Scroll to top of page"
          title="Scroll to top"
          className={`group relative inline-flex h-10 w-10 items-center justify-center overflow-hidden transition-colors duration-200 sm:h-11 sm:w-11 ${
            atTop
              ? "cursor-default text-core-white/35"
              : "text-core-white hover:bg-core-amber hover:text-core-black active:scale-[0.96]"
          }`}
        >
          <ArrowUp
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 sm:h-[18px] sm:w-[18px]"
            aria-hidden="true"
          />
        </button>

        {/* Subtle divider */}
        <span aria-hidden="true" className="h-5 w-px bg-core-white/15" />

        {/* Scroll to Bottom */}
        <button
          type="button"
          onClick={handleScrollBottom}
          disabled={atBottom}
          aria-label="Scroll to bottom of page"
          title="Scroll to bottom"
          className={`group relative inline-flex h-10 w-10 items-center justify-center overflow-hidden transition-colors duration-200 sm:h-11 sm:w-11 ${
            atBottom
              ? "cursor-default text-core-white/35"
              : "text-core-white hover:bg-core-amber hover:text-core-black active:scale-[0.96]"
          }`}
        >
          <ArrowDown
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5 sm:h-[18px] sm:w-[18px]"
            aria-hidden="true"
          />
        </button>

        {/* Closed 1px perimeter border */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-core-white/25 clip-angle-tr-border"
        />
      </div>

      {/* Persistent WhatsApp Direct Action */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with UNITED CORE on WhatsApp"
        className="group relative inline-flex h-10 items-center gap-1.5 overflow-hidden bg-core-amber pl-3.5 pr-5 text-[11px] font-extrabold uppercase tracking-wider text-core-black shadow-xl clip-angle-btn transition-[transform,box-shadow] duration-250 hover:-translate-y-0.5 hover:shadow-2xl active:scale-[0.96] sm:h-11 sm:gap-2 sm:pl-4 sm:pr-6 sm:text-xs"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-core-black transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-core-black/80 clip-angle-btn-border transition-colors duration-250 group-hover:bg-core-amber"
        />
        <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-200 group-hover:text-core-white sm:gap-2">
          <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5" />
          <span>WhatsApp</span>
        </span>
      </a>
    </div>
  );
}
