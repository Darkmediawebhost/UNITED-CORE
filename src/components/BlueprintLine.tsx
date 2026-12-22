import { motion, useReducedMotion } from "motion/react";

interface BlueprintLineProps {
  dark?: boolean;
  accent?: boolean;
  className?: string;
}

export function BlueprintLine({ dark = false, accent = false, className = "" }: BlueprintLineProps) {
  const shouldReduceMotion = useReducedMotion();

  const colorClass = accent
    ? "bg-core-amber"
    : dark
      ? "bg-core-white/15"
      : "bg-core-black/15";

  if (shouldReduceMotion) {
    return <div className={`h-px w-full ${colorClass} ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full ${colorClass} ${className}`}
    />
  );
}
