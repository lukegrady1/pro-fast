import type { Metadata } from "next";
import { Blueprint, Gauge, HardHat } from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { TrackServiceList } from "@/components/TrackServiceList";
import { Reveal } from "@/components/Reveal";
import { CTABand } from "@/components/CTABand";
import { CTAButtons } from "@/components/CTAButtons";
import { commercialProof } from "@/lib/content";

export const metadata: Metadata = {
  title: "Commercial HVAC & Sheet Metal Fabrication",
  description:
    "GC-ready commercial HVAC, custom sheet metal fabrication, ductwork design, and RTU retrofits across Central MA. On spec, on schedule, built to coordinate.",
  alternates: { canonical: "/commercial" },
};

const PROOF_ICONS = [Blueprint, Gauge, HardHat];

export default function CommercialPage() {
  return (
    <>
      <PageHero
        eyebrow="For Your Business"
        title={
          <>
            GC-ready. On spec.
            <br />
            On schedule.
          </>
        }
        intro="Custom fabrication, ductwork design, and commercial systems for builders, property managers, and facilities teams. We hit the dates your project plan depends on — and keep the quality where the spec says it should be."
      >
        <CTAButtons tone="dark" quoteLabel="Request a Bid" />
      </PageHero>

      {/* Proof points */}
      <Section tone="white">
        <div className="mb-12 max-w-2xl">
          <SectionHeading
            eyebrow="Why GCs Call Us"
            title="A sheet metal partner, not just a sub."
          />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {commercialProof.map((p, i) => {
            const Icon = PROOF_ICONS[i] ?? Blueprint;
            return (
              <Reveal key={p.title} delay={i}>
                <div className="flex h-full flex-col rounded-card border border-steel bg-white p-7 shadow-card">
                  <span className="flex size-12 items-center justify-center rounded-sharp bg-navy text-white">
                    <Icon weight="duotone" className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-navy">
                    {p.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate">{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Capability stats band */}
      <Section tone="navy" full>
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <Reveal>
            <p className="eyebrow !text-red">Capacity & Coordination</p>
            <h2 className="h2-section mt-3 max-w-2xl text-white">
              Built to keep your project moving.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-10 border-t border-white/10 pt-12 sm:grid-cols-3">
            {[
              { stat: "In-house", label: "Fabrication shop — we control lead times" }, // [PH]
              { stat: "Submittals", label: "Shop drawings & takeoffs on request" }, // [PH]
              { stat: "After-hours", label: "Scheduling around live operations" }, // [PH]
            ].map((item, i) => (
              <Reveal key={item.label} delay={i}>
                <div>
                  <div className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {item.stat}
                  </div>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-steel">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section tone="mist">
        <div className="mb-12 max-w-2xl">
          <SectionHeading
            eyebrow="Commercial Capabilities"
            title="From shop drawings to crane set."
            intro="Whatever the building needs, we fabricate, install, and service it — coordinated with your trades from rough-in to final."
          />
        </div>
        <TrackServiceList track="commercial" />
      </Section>

      <CTABand
        title="Have a project on the board?"
        body="Send us the drawings or a scope and we'll turn around a clear, competitive bid — and a schedule you can build around."
      />
    </>
  );
}
