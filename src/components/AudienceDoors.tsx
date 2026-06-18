import Link from "next/link";
import { House, Buildings, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

const DOORS = [
  {
    href: "/residential",
    Icon: House,
    eyebrow: "For Your Home",
    title: "Residential HVAC",
    body: "AC, heating, mini-splits, and air quality — comfort handled by people who treat your house like their own.",
    tone: "light" as const,
  },
  {
    href: "/commercial",
    Icon: Buildings,
    eyebrow: "For Your Business",
    title: "Commercial & Fabrication",
    body: "Custom sheet metal, ductwork design, RTUs, and commercial systems — GC-ready, on spec, on schedule.",
    tone: "dark" as const,
  },
];

/**
 * AudienceDoors — two large self-select panels. The 50/50 positioning made
 * structural: pick your track before anything else.
 */
export function AudienceDoors() {
  return (
    <section className="grid lg:grid-cols-2">
      {DOORS.map((door) => {
        const dark = door.tone === "dark";
        return (
          <Link
            key={door.href}
            href={door.href}
            className={`group relative isolate flex min-h-[20rem] flex-col justify-end overflow-hidden p-9 transition-colors lg:min-h-[26rem] lg:p-14 ${
              dark
                ? "brushed-metal bg-navy-deep text-white"
                : "bg-mist text-navy"
            }`}
          >
            {/* scaling texture layer (stands in for photography [PH]) */}
            <div
              aria-hidden
              className={`absolute inset-0 -z-10 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
                dark
                  ? "bg-[radial-gradient(120%_120%_at_80%_0%,rgba(200,16,46,0.16),transparent_55%)]"
                  : "bg-[radial-gradient(120%_120%_at_20%_0%,rgba(18,42,74,0.06),transparent_55%)]"
              }`}
            />

            <door.Icon
              weight="duotone"
              className={`mb-auto size-12 ${dark ? "text-red" : "text-navy"}`}
            />

            <div className="absolute right-9 top-9 lg:right-14 lg:top-14">
              <ArrowUpRight
                weight="bold"
                className={`size-7 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                  dark ? "text-steel" : "text-slate"
                }`}
              />
            </div>

            <p
              className={`eyebrow ${dark ? "!text-red" : ""}`}
            >
              {door.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight lg:text-4xl">
              <span className="relative inline">
                {door.title}
                {/* underline draws in */}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-red transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
              </span>
            </h2>
            <p
              className={`mt-4 max-w-md text-base leading-relaxed ${
                dark ? "text-[#E7EBF1]" : "text-slate"
              }`}
            >
              {door.body}
            </p>
          </Link>
        );
      })}
    </section>
  );
}
