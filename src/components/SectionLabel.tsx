import { motion, useReducedMotion } from "motion/react";

interface SectionLabelProps {
  number: string;
  label: string;
  dark?: boolean;
  className?: string;
}

export function SectionLabel({ number, label, dark = false, className = "" }: SectionLabelProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={`inline-flex flex-col gap-2.5 ${className}`}>
        <span className="block h-[2px] w-12 bg-core-amber" aria-hidden="true" />
        <p
          className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${
            dark ? "text-core-amber" : "text-steel"
          }`}
        >
          <span className="font-display-expanded tabular-nums">{number}</span>
          <span aria-hidden="true">·</span>
          <span>{label}</span>
        </p>
      </div>
    );
  }

  return (
    <div className={`inline-flex flex-col gap-2.5 ${className}`}>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "left center" }}
        className="block h-[2px] w-12 bg-core-amber"
      />
      <motion.p
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${
          dark ? "text-core-amber" : "text-steel"
        }`}
      >
        <span className="font-display-expanded tabular-nums">{number}</span>
        <span aria-hidden="true">·</span>
        <span>{label}</span>
      </motion.p>
    </div>
  );
}
