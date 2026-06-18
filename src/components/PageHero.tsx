import { Reveal } from "./Reveal";

/**
 * PageHero — compact navy hero for inner pages. Eyebrow + H1 + intro,
 * with the brushed-metal motif and a red base rule for continuity.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="brushed-metal relative overflow-hidden bg-navy-deep">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-red/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h1-hero mt-4 text-white">{title}</h1>
          {intro && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#E7EBF1]">
              {intro}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-red via-red to-red/0" />
    </section>
  );
}
