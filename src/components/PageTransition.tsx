import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function PageTransition() {
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const isFirstRender = useRef(true);
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (shouldReduceMotion) return;

    setWiping(true);
    const timer = window.setTimeout(() => setWiping(false), 360);
    return () => window.clearTimeout(timer);
  }, [pathname, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {wiping && (
        <motion.div
          key={pathname}
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "left center" }}
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-core-amber"
        />
      )}
    </AnimatePresence>
  );
}
