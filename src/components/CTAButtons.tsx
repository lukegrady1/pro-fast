import Link from "next/link";
import { Phone, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { business } from "@/lib/content";

/**
 * CTAButtons — primary "Call" (red) + secondary "Get a Quote".
 * `tone="dark"` styles the secondary button for navy backgrounds.
 */
export function CTAButtons({
  tone = "light",
  quoteLabel = "Get a Free Quote",
  className = "",
}: {
  tone?: "light" | "dark";
  quoteLabel?: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={business.phoneHref}
        className="group inline-flex items-center justify-center gap-2.5 rounded-sharp bg-red px-7 py-4 text-base font-semibold text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-dark hover:shadow-lift"
      >
        <Phone weight="fill" className="size-5" />
        Call {business.phone}
      </a>
      <Link
        href="/contact"
        className={`group inline-flex items-center justify-center gap-2 rounded-sharp border px-7 py-4 text-base font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
          tone === "dark"
            ? "border-steel/50 text-white hover:border-steel hover:bg-white/5"
            : "border-steel text-navy hover:border-navy hover:bg-mist"
        }`}
      >
        {quoteLabel}
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
