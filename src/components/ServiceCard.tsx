import { createElement } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { getIcon } from "@/lib/icons";
import type { ServiceItem, Track } from "@/lib/content";

export function ServiceCard({
  service,
  track,
}: {
  service: ServiceItem;
  track: Track;
}) {
  const href = track === "residential" ? "/residential" : "/commercial";

  return (
    <Link
      href={`${href}#${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-card border border-steel bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:-translate-y-1"
    >
      {/* red top-border draws in left→right on hover/focus */}
      <span className="absolute inset-x-0 top-0 h-0.5 w-0 bg-red transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full group-focus-visible:w-full" />

      <span className="flex size-12 items-center justify-center rounded-sharp bg-mist text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white">
        {createElement(getIcon(service.icon), {
          weight: "duotone",
          className: "size-6",
        })}
      </span>

      <h3 className="mt-5 text-xl font-bold text-navy">{service.title}</h3>
      <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-slate">
        {service.blurb}
      </p>

      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-red">
        Learn more
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
