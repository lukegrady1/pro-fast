import type { Metadata } from "next";
import {
  Certificate,
  Ruler,
  Handshake,
  Lightning,
  MapPin,
} from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { StatCounter } from "@/components/StatCounter";
import { CTABand } from "@/components/CTABand";
import {
  certifications,
  serviceAreas,
  stats,
  business,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About Pro-Fast",
  description:
    "Family-owned HVAC and sheet metal company serving MetroWest & Central MA since 2009. Licensed, insured, EPA & NATE certified — precision work for homes and businesses.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    Icon: Ruler,
    title: "Precision first",
    body: "Sheet metal that fits to the millimeter, HVAC that runs quiet and clean. Close enough is never close enough.",
  },
  {
    Icon: Lightning,
    title: "Fast, not rushed",
    body: "We move quickly because we plan well — not because we cut corners. Speed and quality aren't a trade-off here.",
  },
  {
    Icon: Handshake,
    title: "Straight answers",
    body: "Honest scopes, fair prices, no pressure. We'd rather earn a repeat customer than win one oversold job.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Pro-Fast"
        title="A family shop with an engineer's standard."
        intro="Since 2009, we've built a reputation across MetroWest for work that's precise, fast, and done right — whether it's a homeowner's furnace or a 40,000 sq ft build." /* [PH] year/story */
      />

      {/* Story + stats */}
      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Our Story</p>
              <div className="mt-4 space-y-5 text-lg leading-relaxed text-slate">
                {/* [PH] — replace with the real founding story */}
                <p>
                  Pro-Fast started with a simple frustration: too many HVAC
                  companies treated sheet metal as an afterthought. We thought
                  the opposite — that the ductwork hidden in the walls is
                  exactly where craftsmanship matters most.
                </p>
                <p>
                  Today we&apos;re a family-owned and operated shop serving both
                  homeowners and the builders, GCs, and property managers who
                  keep MetroWest growing. Same crew, same standard, whether the
                  job is a single mini-split or a full commercial fit-out.
                </p>
                <p>
                  We&apos;re licensed, insured, and certified — but what
                  customers remember is that we showed up on time, worked clean,
                  and did exactly what we said we would.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={1}>
              <div className="grid grid-cols-2 gap-x-6 gap-y-10 rounded-card border border-steel bg-mist p-8">
                {stats.map((stat) => (
                  <StatCounter key={stat.label} stat={stat} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section tone="mist">
        <div className="mb-12 max-w-2xl">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Three words: precise, fast, built-right."
          />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i}>
              <div className="flex h-full flex-col rounded-card border border-steel bg-white p-7 shadow-card">
                <span className="flex size-12 items-center justify-center rounded-sharp bg-red/10 text-red">
                  <v.Icon weight="fill" className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-navy">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-slate">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Certs + service area */}
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Credentials"
              title="Certified, licensed, insured."
            />
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {certifications.map((cert, i) => (
                <Reveal as="li" key={cert} delay={i % 2}>
                  <div className="flex items-center gap-3 rounded-card border border-steel bg-white p-5 shadow-card">
                    <Certificate
                      weight="duotone"
                      className="size-7 shrink-0 text-red"
                    />
                    <span className="font-semibold text-navy">{cert}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading
              eyebrow="Where We Work"
              title="MetroWest & Central MA."
            />
            <Reveal className="mt-8">
              <div className="rounded-card border border-steel bg-mist p-7">
                <p className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <MapPin weight="fill" className="size-4 text-red" />
                  Based in {business.address.city}, {business.address.state}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {serviceAreas.map((town) => (
                    <li
                      key={town}
                      className="rounded-sharp border border-steel bg-white px-3 py-1.5 text-sm text-ink"
                    >
                      {town}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <CTABand
        title="Work with a team that sweats the details."
        body="Homeowner or GC, you'll get the same precise, fast, no-nonsense service. Let's talk about your project."
      />
    </>
  );
}
