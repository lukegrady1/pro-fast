import { Reveal } from "./Reveal";
import { CTAButtons } from "./CTAButtons";
import { business } from "@/lib/content";

export function CTABand({
  title = "Ready when you are.",
  body = "Call for fast service or send a few details and we'll get you a quote. Homeowner or GC — you'll talk to a pro, not a call center.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="brushed-metal relative overflow-hidden bg-navy-deep">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-red/15 blur-3xl"
      />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-9 px-5 py-16 lg:flex-row lg:items-center lg:px-8 lg:py-20">
        <Reveal className="max-w-xl">
          <h2 className="h2-section text-white">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#E7EBF1]">{body}</p>
          <p className="mt-5 font-display text-2xl font-bold text-white">
            <a href={business.phoneHref} className="hover:text-red">
              {business.phone}
            </a>
          </p>
        </Reveal>
        <Reveal delay={1} className="shrink-0">
          <CTAButtons tone="dark" />
        </Reveal>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-red via-red to-red/0" />
    </section>
  );
}
