"use client";

import { House, Buildings } from "@phosphor-icons/react";
import { motion } from "motion/react";
import type { Track } from "@/lib/content";

const OPTIONS: { value: Track; label: string; Icon: typeof House }[] = [
  { value: "residential", label: "For Your Home", Icon: House },
  { value: "commercial", label: "For Your Business", Icon: Buildings },
];

/**
 * TrackToggle — animated pill switch (Residential / Commercial) with a sliding
 * indicator. Keyboard-accessible via a radiogroup pattern.
 */
export function TrackToggle({
  value,
  onChange,
}: {
  value: Track;
  onChange: (t: Track) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Choose track"
      className="relative inline-flex rounded-card border border-steel bg-mist p-1"
    >
      {OPTIONS.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 flex items-center gap-2 rounded-sharp px-4 py-2.5 text-sm font-semibold transition-colors duration-300 sm:px-6 ${
              active ? "text-white" : "text-slate hover:text-navy"
            }`}
          >
            {active && (
              <motion.span
                layoutId="track-pill"
                className="absolute inset-0 -z-10 rounded-sharp bg-navy"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            <opt.Icon
              weight={active ? "fill" : "regular"}
              className="size-4"
            />
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
