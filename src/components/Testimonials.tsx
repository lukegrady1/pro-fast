import { Quotes, Star } from "@phosphor-icons/react/dist/ssr";
import { testimonials, business } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((t, i) => (
        <Reveal as="article" key={t.quote} delay={i}>
          <figure className="flex h-full flex-col rounded-card border border-steel bg-white p-7 shadow-card">
            <Quotes weight="fill" className="size-8 text-red/30" />
            <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 border-t border-steel pt-4">
              <div className="mb-1 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} weight="fill" className="size-4 text-red" />
                ))}
              </div>
              <div className="font-semibold text-navy">{t.name}</div>
              <div className="text-sm text-slate">{t.location}, MA</div>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

export function GoogleRatingBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-sharp border border-steel bg-white px-4 py-2 text-sm font-semibold text-navy shadow-card">
      <Star weight="fill" className="size-4 text-red" />
      {business.rating} on Google · {business.reviewCount}+ reviews
    </span>
  );
}
