/**
 * BeforeAfterPanels — engineered SVG stand-ins for the before/after photos [PH].
 * Pure presentational; shared by the interactive slider and its static fallback.
 */

function PanelLabel({ text, side }: { text: string; side: "left" | "right" }) {
  return (
    <span
      className={`absolute bottom-4 ${
        side === "left" ? "left-4" : "right-4"
      } rounded-sharp bg-navy-deep/85 px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-white`}
    >
      {text}
    </span>
  );
}

/* BEFORE — bare framing [PH] */
export function FramingPanel() {
  return (
    <div className="relative h-full w-full bg-[#cdd2d8]">
      <svg
        className="h-full w-full"
        viewBox="0 0 160 100"
        preserveAspectRatio="xMidYMid slice"
        aria-label="Before: bare framing"
      >
        <rect width="160" height="100" fill="#c2c7ce" />
        {/* studs */}
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={6 + i * 18} y="8" width="5" height="84" fill="#9aa3ad" />
        ))}
        {/* top + bottom plates */}
        <rect x="0" y="6" width="160" height="5" fill="#828c97" />
        <rect x="0" y="88" width="160" height="6" fill="#828c97" />
        {/* a lone hanging strap */}
        <rect x="64" y="11" width="2" height="40" fill="#727c87" />
      </svg>
      <PanelLabel text="Before — bare framing" side="left" />
    </div>
  );
}

/* AFTER — finished ductwork [PH] */
export function DuctworkPanel() {
  return (
    <div className="relative h-full w-full bg-navy">
      <svg
        className="h-full w-full"
        viewBox="0 0 160 100"
        preserveAspectRatio="xMidYMid slice"
        aria-label="After: finished ductwork"
      >
        <defs>
          <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e9edf2" />
            <stop offset="0.5" stopColor="#c9ced6" />
            <stop offset="1" stopColor="#aeb6c0" />
          </linearGradient>
        </defs>
        <rect width="160" height="100" fill="#122a4a" />
        {/* main trunk */}
        <rect x="10" y="30" width="140" height="22" fill="url(#metal)" />
        {/* seams */}
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={28 + i * 22} y="30" width="1.4" height="22" fill="#8d96a1" />
        ))}
        {/* takeoff branches */}
        <rect x="44" y="52" width="14" height="30" fill="url(#metal)" />
        <rect x="104" y="52" width="14" height="30" fill="url(#metal)" />
        {/* hanger straps */}
        <rect x="40" y="14" width="2" height="16" fill="#7b8590" />
        <rect x="120" y="14" width="2" height="16" fill="#7b8590" />
      </svg>
      <PanelLabel text="After — finished ductwork" side="right" />
    </div>
  );
}
