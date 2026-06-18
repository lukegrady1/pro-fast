import Link from "next/link";
import { Phone, EnvelopeSimple, MapPin, Clock } from "@phosphor-icons/react/dist/ssr";
import {
  business,
  navLinks,
  serviceAreas,
  certifications,
} from "@/lib/content";
import { Logo } from "./Logo";

export function Footer() {
  const year = 2026; // [PH] static to avoid hydration drift; bump as needed

  return (
    <footer className="relative bg-navy-deep text-steel">
      {/* thin red top rule */}
      <div className="h-0.5 w-full bg-red" />

      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + NAP */}
          <div className="lg:col-span-4">
            <Logo variant="white" className="h-9 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-steel/80">
              Precision HVAC and custom sheet metal for homes and businesses
              across MetroWest &amp; Central Massachusetts.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={business.phoneHref}
                className="flex items-center gap-3 text-white transition-colors hover:text-red"
              >
                <Phone weight="fill" className="size-4 shrink-0 text-red" />
                {business.phone}
              </a>
              <a
                href={`mailto:${business.email}`}
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <EnvelopeSimple className="size-4 shrink-0 text-red" />
                {business.email}
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-red" />
                <span>
                  {business.address.street}
                  <br />
                  {business.address.city}, {business.address.state}{" "}
                  {business.address.zip}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-red" />
                <span>
                  {business.hoursStructured.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow mb-4 !text-steel">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service area */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-4 !text-steel">Service Area</h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-steel/80">
              {serviceAreas.map((town) => (
                <li key={town}>{town}</li>
              ))}
            </ul>
          </div>

          {/* Certs + CTA */}
          <div className="lg:col-span-3">
            <h3 className="eyebrow mb-4 !text-steel">Credentials</h3>
            <ul className="space-y-2.5">
              {certifications.map((cert) => (
                <li
                  key={cert}
                  className="inline-flex items-center gap-2 text-sm"
                >
                  <span className="size-1.5 rounded-full bg-red" />
                  {cert}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-sharp bg-red px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-dark"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-steel/60 sm:flex-row sm:items-center">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>Licensed &amp; Insured · MetroWest, Massachusetts</p>
        </div>
      </div>
    </footer>
  );
}
