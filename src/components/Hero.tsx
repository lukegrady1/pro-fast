"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { Star, ShieldCheck, Clock, Wrench } from "@phosphor-icons/react";
import { CTAButtons } from "./CTAButtons";

const EYEBROW = "Serving Marlborough, Northborough & MetroWest";
// per-line clip-up reveal
const H1_LINES = ["Precision HVAC & Sheet Metal —", "Done Fast, Done Right."];
const SUB =
  "Residential comfort and commercial fabrication from one MetroWest team that sweats the details. Licensed, insured, and 24/7 when it counts.";

const TRUST = [
  { Icon: Star, label: "4.9 ★ Rated" },
  { Icon: Clock, label: "15+ Years" },
  { Icon: ShieldCheck, label: "Licensed & Insured" },
  { Icon: Wrench, label: "24/7 Emergency" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // ≤12px parallax on the brushed-metal layer
  const parallax = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  const stagger = (i: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.1 + i * 0.08, ease },
  });

  return (
    <section
      ref={ref}
      className="brushed-metal relative overflow-hidden bg-navy-deep"
    >
      {/* parallax atmosphere layer */}
      <motion.div
        aria-hidden
        style={{ y: parallax }}
        className="pointer-events-none absolute inset-0 -z-0 opacity-60"
      >
        <div className="absolute -right-32 top-0 h-[40rem] w-[40rem] rounded-full bg-red/10 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-navy/40 blur-3xl" />
      </motion.div>

      {/* diagonal hairline echoing a duct seam */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-[18%] hidden w-px rotate-12 bg-gradient-to-b from-transparent via-steel/20 to-transparent lg:block"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-20 lg:grid-cols-12 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="lg:col-span-9 xl:col-span-8">
          <motion.p
            {...stagger(0)}
            className="eyebrow"
          >
            {EYEBROW}
          </motion.p>

          <h1 className="h1-hero mt-5 text-white">
            {H1_LINES.map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: reduce ? 0 : "110%", opacity: reduce ? 0 : 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.1, ease }}
                >
                  {i === H1_LINES.length - 1 ? (
                    <>
                      Done Fast,{" "}
                      <span className="text-red">Done Right.</span>
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            {...stagger(5)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#E7EBF1]"
          >
            {SUB}
          </motion.p>

          <motion.div {...stagger(6)} className="mt-9">
            <CTAButtons tone="dark" />
          </motion.div>

          {/* trust strip */}
          <motion.ul
            {...stagger(7)}
            className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-7"
          >
            {TRUST.map(({ Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-sm font-medium text-steel"
              >
                <Icon weight="fill" className="size-4 text-red" />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* bottom red rule */}
      <div className="relative h-1 w-full bg-gradient-to-r from-red via-red to-red/0" />
    </section>
  );
}
