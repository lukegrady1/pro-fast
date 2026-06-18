import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { ProcessSteps } from "@/components/ProcessSteps";
import { SectionHeading } from "@/components/SectionHeading";
import { CTABand } from "@/components/CTABand";

export const metadata: Metadata = {
  title: "HVAC & Sheet Metal Services",
  description:
    "Residential HVAC and commercial sheet metal fabrication services across MetroWest MA — AC, heating, mini-splits, ductwork design, RTUs, and custom fabrication.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything we do, end to end."
        intro="Two tracks, one standard. Toggle between residential service and commercial fabrication to see exactly what we deliver — and what's included."
      />

      <Section tone="white">
        <ServicesExplorer defaultTrack="residential" />
      </Section>

      <Section tone="mist">
        <div className="mb-14 max-w-2xl">
          <SectionHeading
            eyebrow="How It Works"
            title="The same precise process, every job."
          />
        </div>
        <ProcessSteps />
      </Section>

      <CTABand title="Not sure what you need?" body="Tell us about the project and we'll point you to the right fix — and a fair price. Free estimates, always." />
    </>
  );
}
