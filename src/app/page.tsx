import { Hero } from "@/components/Hero";
import { AudienceDoors } from "@/components/AudienceDoors";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCounter } from "@/components/StatCounter";
import { Reveal } from "@/components/Reveal";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ProcessSteps } from "@/components/ProcessSteps";
import { Testimonials, GoogleRatingBadge } from "@/components/Testimonials";
import { CTABand } from "@/components/CTABand";
import { stats } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />

      <AudienceDoors />

      {/* What we do — track-aware grid */}
      <Section tone="white">
        <div className="mb-12 text-center">
          <SectionHeading
            align="center"
            eyebrow="What We Do"
            title="One team. Two specialties. Zero shortcuts."
            intro="Pick your track — everything below speaks to you."
          />
        </div>
        <ServiceGrid defaultTrack="residential" />
      </Section>

      {/* Why Pro-Fast — stat counters */}
      <Section tone="mist">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Pro-Fast"
              title="Engineered precision, delivered fast."
              intro="We do two things that look different but share one trait: precision. Sheet metal that fits to the millimeter; HVAC that runs quiet and clean. That's what every number here is built on."
            />
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-x-8 gap-y-12">
              {stats.map((stat, i) => (
                <Reveal key={stat.label} delay={i}>
                  <StatCounter stat={stat} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Before / After */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The Work"
              title="From bare framing to finished ductwork."
              intro="Drag the slider to see the difference precision makes. Clean runs, proper support, sealed seams — the parts you never see, done right."
            />
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <BeforeAfter />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section tone="mist">
        <div className="mb-14 max-w-2xl">
          <SectionHeading
            eyebrow="How It Works"
            title="Three steps. No runaround."
          />
        </div>
        <ProcessSteps />
      </Section>

      {/* Testimonials */}
      <Section tone="white">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Reviews"
            title="Trusted by homeowners and GCs alike."
          />
          <Reveal>
            <GoogleRatingBadge />
          </Reveal>
        </div>
        <Testimonials />
      </Section>

      <CTABand />
    </>
  );
}
