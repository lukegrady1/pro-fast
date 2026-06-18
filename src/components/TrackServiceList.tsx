import { Check } from "@phosphor-icons/react/dist/ssr";
import { services, type Track } from "@/lib/content";
import { getIcon } from "@/lib/icons";
import { Reveal } from "./Reveal";

/** Static, single-track service detail grid (server component). */
export function TrackServiceList({ track }: { track: Track }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {services[track].map((service, i) => {
        const Icon = getIcon(service.icon);
        return (
          <Reveal as="article" key={service.slug} delay={i % 2}>
            <article
              id={service.slug}
              className="flex h-full scroll-mt-28 flex-col rounded-card border border-steel bg-white p-7 shadow-card"
            >
              <span className="flex size-12 items-center justify-center rounded-sharp bg-mist text-navy">
                <Icon weight="duotone" className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-navy">
                {service.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate">
                {service.description}
              </p>
              <ul className="mt-5 space-y-2.5 border-t border-steel pt-5">
                {service.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5">
                    <Check
                      weight="bold"
                      className="mt-0.5 size-4 shrink-0 text-red"
                    />
                    <span className="text-[0.9375rem] text-ink">{inc}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
