"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ArrowRight } from "@phosphor-icons/react";
import { services, type Track } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { TrackToggle } from "./TrackToggle";

export function ServicesExplorer({
  defaultTrack = "residential",
}: {
  defaultTrack?: Track;
}) {
  const [track, setTrack] = useState<Track>(defaultTrack);
  const reduce = useReducedMotion();
  const cta = track === "residential" ? "/residential" : "/commercial";

  return (
    <div>
      <div className="flex justify-center">
        <TrackToggle value={track} onChange={setTrack} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={track}
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -12 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 space-y-5"
        >
          {services[track].map((service, i) => {
            const Icon = getIcon(service.icon);
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="grid scroll-mt-28 gap-7 rounded-card border border-steel bg-white p-7 shadow-card lg:grid-cols-12 lg:p-9"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-sharp bg-navy text-white">
                      <Icon weight="duotone" className="size-7" />
                    </span>
                    <span className="font-display text-sm font-semibold uppercase tracking-widest text-slate">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-5 text-2xl font-extrabold text-navy">
                    {service.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-slate">
                    {service.description}
                  </p>
                  <Link
                    href={cta}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-red"
                  >
                    See {track === "residential" ? "residential" : "commercial"}{" "}
                    details
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7 lg:border-l lg:border-steel lg:pl-9">
                  <p className="eyebrow mb-4">What&apos;s included</p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {service.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check
                          weight="bold"
                          className="mt-0.5 size-4 shrink-0 text-red"
                        />
                        <span className="text-[0.9375rem] text-ink">
                          {inc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
