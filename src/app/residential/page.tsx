import type { Metadata } from "next";
import Link from "next/link";
import {
  CurrencyDollar,
  Clock,
  Sparkle,
  Phone,
} from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { TrackServiceList } from "@/components/TrackServiceList";
import { Reveal } from "@/components/Reveal";
import { Testimonials, GoogleRatingBadge } from "@/components/Testimonials";
import { CTABand } from "@/components/CTABand";
import { CTAButtons } from "@/components/CTAButtons";
import { serviceAreas, business } from "@/lib/content";

export const metadata: Metadata = {
  title: "Residential HVAC in MetroWest MA",
  description:
    "Home heating, cooling, mini-splits, and air quality across Marlborough, Northborough & MetroWest. Free estimates, financing available, 24/7 emergency service.",
  alternates: { canonical: "/residential" },
};

const CALLOUTS = [
  {
    Icon: CurrencyDollar,
    title: "Free estimates",
    body: "Know the price before any work starts — no fees, no obligation.",
  },
  {
    Icon: Sparkle,
    title: "Financing available",
    body: "Flexible options so a new system fits your budget, not just your home.",
  },
  {
    Icon: Clock,
    title: "24/7 emergency",
    body: "No heat in January? We answer when you need us most.",
  },
];

export default function ResidentialPage() {
  return (
    <>
      <PageHero
        eyebrow="For Your Home"
        title={
          <>
            Comfort you set
            <br />
            and forget.
          </>
        }
        intro="Heating, cooling, and air quality from a team that treats your house like their own. Honest advice, clean installs, and systems sized to run quiet and efficient for years."
      >
        <CTAButtons tone="dark" quoteLabel="Get a Free Estimate" />
      </PageHero>

      {/* Callouts */}
      <Section tone="white">
        <div className="grid gap-5 md:grid-cols-3">
          {CALLOUTS.map((c, i) => (
            <Reveal key={c.title} delay={i}>
              <div className="flex h-full gap-4 rounded-card border border-steel bg-white p-7 shadow-card">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-sharp bg-red/10 text-red">
                  <c.Icon weight="fill" className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy">{c.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-slate">
                    {c.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section tone="mist">
        <div className="mb-12 max-w-2xl">
          <SectionHeading
            eyebrow="Home Services"
            title="Whole-home comfort, handled."
            intro="From a summer AC emergency to a full system upgrade, here's how we keep MetroWest homes comfortable year-round."
          />
        </div>
        <TrackServiceList track="residential" />
      </Section>

      {/* Emergency highlight */}
      <Section tone="navy" full>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 lg:flex-row lg:items-center lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="eyebrow !text-red">24/7 Emergency Service</p>
            <h2 className="h2-section mt-3 text-white">
              No heat? No cool? We pick up.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#E7EBF1]">
              HVAC doesn&apos;t fail on a schedule. When your system goes down,
              call us any hour — we&apos;ll get you comfortable fast.
            </p>
          </Reveal>
          <Reveal delay={1}>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-3 rounded-sharp bg-red px-8 py-5 font-display text-xl font-bold text-white shadow-lift transition-colors hover:bg-red-dark"
            >
              <Phone weight="fill" className="size-6" />
              {business.phone}
            </a>
          </Reveal>
        </div>
      </Section>

      {/* Reviews */}
      <Section tone="white">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Homeowner Reviews"
            title="Neighbors who'd call us again."
          />
          <Reveal>
            <GoogleRatingBadge />
          </Reveal>
        </div>
        <Testimonials />
        <Reveal className="mt-12">
          <p className="text-sm text-slate">
            Proudly serving{" "}
            <span className="text-ink">{serviceAreas.slice(0, 8).join(", ")}</span>{" "}
            and surrounding MetroWest &amp; Central MA.{" "}
            <Link href="/contact" className="font-semibold text-red">
              See if we cover your town →
            </Link>
          </p>
        </Reveal>
      </Section>

      <CTABand
        title="Let's get your home comfortable."
        body="Free estimate, financing available, and a crew that shows up on time and works clean."
      />
    </>
  );
}
