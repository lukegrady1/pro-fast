import type { ReactNode } from "react";

/**
 * Section — consistent vertical rhythm + max-width container.
 * tone: white | mist (alternating light bands) | navy (dark band).
 */
export function Section({
  children,
  tone = "white",
  className = "",
  full = false,
  id,
}: {
  children: ReactNode;
  tone?: "white" | "mist" | "navy";
  className?: string;
  /** full-bleed: skip the inner max-width container */
  full?: boolean;
  id?: string;
}) {
  const bg =
    tone === "mist"
      ? "bg-mist"
      : tone === "navy"
        ? "brushed-metal bg-navy-deep"
        : "bg-white";

  return (
    <section id={id} className={`${bg} ${className}`}>
      {full ? (
        children
      ) : (
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          {children}
        </div>
      )}
    </section>
  );
}
