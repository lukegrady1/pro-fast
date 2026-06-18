"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useInView } from "motion/react";
import { processSteps } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProcessSteps() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });
  const reduce = useReducedMotion();

  return (
    <ol ref={ref} className="relative grid gap-10 md:grid-cols-3 md:gap-6">
      {/* connecting hairline draws across on scroll (desktop) */}
      <div
        aria-hidden
        className="absolute left-0 right-0 top-7 hidden md:block"
      >
        <motion.div
          className="h-px origin-left bg-steel"
          initial={{ scaleX: 0 }}
          animate={inView && !reduce ? { scaleX: 1 } : reduce ? { scaleX: 1 } : {}}
          transition={{ duration: 1, ease }}
        />
      </div>

      {processSteps.map((step, i) => (
        <motion.li
          key={step.num}
          className="relative"
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 + i * 0.15, ease }}
        >
          <div className="relative z-10 mb-5 inline-flex size-14 items-center justify-center rounded-card border border-steel bg-white font-display text-xl font-extrabold text-red shadow-card">
            {step.num}
          </div>
          <h3 className="text-xl font-bold text-navy">{step.title}</h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-slate">
            {step.body}
          </p>
        </motion.li>
      ))}
    </ol>
  );
}
