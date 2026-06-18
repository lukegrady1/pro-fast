"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { services, type Track } from "@/lib/content";
import { TrackToggle } from "./TrackToggle";
import { ServiceCard } from "./ServiceCard";

export function ServiceGrid({
  defaultTrack = "residential",
}: {
  defaultTrack?: Track;
}) {
  const [track, setTrack] = useState<Track>(defaultTrack);
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col items-center">
      <TrackToggle value={track} onChange={setTrack} />

      <div className="mt-12 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={track}
            initial={{ opacity: 0, y: reduce ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {services[track].map((service) => (
              <ServiceCard key={service.slug} service={service} track={track} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
