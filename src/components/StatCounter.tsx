"use client";

import { useEffect, useRef, useState } from "react";
import {
  useInView,
  useReducedMotion,
  animate,
} from "motion/react";
import type { Stat } from "@/lib/content";

export function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, stat.value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  // Under reduced motion (or before in-view) show the final value with no count-up.
  const shown = reduce && inView ? stat.value : display;
  const formatted =
    stat.value >= 1000
      ? Math.round(shown).toLocaleString("en-US")
      : Math.round(shown).toString();

  return (
    <div ref={ref} className="flex flex-col">
      <div className="font-display text-5xl font-extrabold leading-none tracking-tight text-red sm:text-6xl">
        {stat.prefix}
        {formatted}
        {stat.suffix}
      </div>
      <div className="mt-3 text-sm font-medium uppercase tracking-wider text-slate">
        {stat.label}
      </div>
    </div>
  );
}
