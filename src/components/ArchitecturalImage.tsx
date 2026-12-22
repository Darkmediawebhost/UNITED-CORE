import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  darkFallback?: boolean;
  clipClass?: string;
  reveal?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  className = "",
  aspectClass = "aspect-[4/3]",
  priority = false,
  darkFallback = true,
  clipClass = "clip-angle-panel",
  reveal = true,
}: ArchitecturalImageProps) {
  const shouldReduceMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  const animateOnScroll = reveal && !priority && !shouldReduceMotion;

  return (
    <div
      className={`relative overflow-hidden ${aspectClass} ${clipClass} ${
        darkFallback ? "bg-core-black text-core-white" : "bg-concrete text-core-black"
      } ${className}`}
    >
      {!failed ? (
        animateOnScroll ? (
          <motion.div
            initial={{ opacity: 0.25, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: "some", margin: "0px 0px -20px 0px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              fetchPriority="auto"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
          </motion.div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        )
      ) : (
        <div
          className={`flex h-full w-full flex-col justify-between p-6 ${
            darkFallback ? "blueprint-grid-dark bg-core-black" : "blueprint-grid-light bg-concrete"
          }`}
          role="img"
          aria-label={alt}
        >
          <div className="h-2 w-12 bg-core-amber" aria-hidden="true" />
          <p className="max-w-sm text-sm font-medium opacity-80">{alt}</p>
        </div>
      )}
    </div>
  );
}
