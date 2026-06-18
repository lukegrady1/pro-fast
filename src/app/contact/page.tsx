import type { Metadata } from "next";
import {
  Phone,
  EnvelopeSimple,
  MapPin,
  Clock,
} from "@phosphor-icons/react/dist/ssr";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal } from "@/components/Reveal";
import { business, serviceAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact & Free Quote",
  description:
    "Call 508-981-7055 or request a free quote from Pro-Fast Sheet Metal & Ductwork. Serving Marlborough, Northborough & MetroWest MA — residential & commercial.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk specifics."
        intro="Call for fast service or send a few details below. Homeowner or GC — you'll reach a pro, get a free estimate, and never a pushy sales pitch."
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="text-2xl font-extrabold text-navy">
                Request a free quote
              </h2>
              <p className="mt-2 text-slate">
                Tell us what you need — we&apos;ll get back to you fast.
              </p>
              <div className="mt-8">
                <QuoteForm />
              </div>
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-5">
            <Reveal delay={1}>
              <div className="rounded-card border border-steel bg-mist p-7 shadow-card">
                <h2 className="text-lg font-bold text-navy">
                  Reach us directly
                </h2>
                <ul className="mt-5 space-y-5 text-[0.9375rem]">
                  <ContactRow Icon={Phone} label="Phone">
                    <a
                      href={business.phoneHref}
                      className="font-semibold text-navy hover:text-red"
                    >
                      {business.phone}
                    </a>
                  </ContactRow>
                  <ContactRow Icon={EnvelopeSimple} label="Email">
                    <a
                      href={`mailto:${business.email}`}
                      className="text-ink hover:text-red"
                    >
                      {business.email}
                    </a>
                  </ContactRow>
                  <ContactRow Icon={MapPin} label="Address">
                    <span className="text-ink">
                      {business.address.street}, {business.address.city},{" "}
                      {business.address.state} {business.address.zip}
                    </span>
                  </ContactRow>
                  <ContactRow Icon={Clock} label="Hours">
                    <span className="text-ink">
                      {business.hoursStructured.map((h) => (
                        <span key={h.days} className="block">
                          {h.days}: {h.time}
                        </span>
                      ))}
                    </span>
                  </ContactRow>
                </ul>

                <div className="mt-6 border-t border-steel pt-5">
                  <p className="eyebrow mb-3">Service Area</p>
                  <p className="text-sm leading-relaxed text-slate">
                    {serviceAreas.join(" · ")}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Map */}
            <Reveal delay={2} className="mt-5">
              <div className="overflow-hidden rounded-card border border-steel shadow-card">
                <iframe
                  title={`Map to ${business.name}`}
                  src={business.mapEmbedSrc}
                  className="h-72 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </aside>
        </div>
      </Section>
    </>
  );
}

function ContactRow({
  Icon,
  label,
  children,
}: {
  Icon: React.ComponentType<{ className?: string; weight?: "fill" }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-sharp bg-white text-red shadow-card">
        <Icon weight="fill" className="size-4" />
      </span>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate">
          {label}
        </div>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
