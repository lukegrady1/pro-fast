/**
 * Logo — placeholder wordmark [PH]. Swap for the real logo asset before launch.
 * "Folded sheet-metal" glyph + Pro-Fast wordmark. Inherits color via currentColor
 * on the wordmark; the glyph carries the brand red.
 */
interface LogoProps {
  className?: string;
  /** "navy" for light backgrounds, "white" for dark sections */
  variant?: "navy" | "white";
}

export function Logo({ className, variant = "navy" }: LogoProps) {
  const wordColor = variant === "white" ? "#FFFFFF" : "#122A4A";
  const subColor = variant === "white" ? "#C9CED6" : "#5B6573";

  return (
    <svg
      viewBox="0 0 188 40"
      className={className}
      role="img"
      aria-label="Pro-Fast Sheet Metal & Ductwork"
      fill="none"
    >
      {/* folded-metal glyph */}
      <g>
        <path d="M2 30 L14 6 L20 6 L8 30 Z" fill="#C8102E" />
        <path d="M12 30 L24 6 L30 6 L18 30 Z" fill="#122A4A" opacity={variant === "white" ? 0 : 1} />
        <path d="M12 30 L24 6 L30 6 L18 30 Z" fill="#FFFFFF" opacity={variant === "white" ? 1 : 0} />
        <path d="M22 30 L34 6 L40 6 L28 30 Z" fill="#C8102E" />
      </g>
      <text
        x="50"
        y="22"
        fontFamily="Archivo, system-ui, sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="-0.5"
        fill={wordColor}
      >
        PRO-FAST
      </text>
      <text
        x="50.5"
        y="34"
        fontFamily="Archivo, system-ui, sans-serif"
        fontWeight="600"
        fontSize="6.7"
        letterSpacing="2.1"
        fill={subColor}
      >
        SHEET METAL &amp; DUCTWORK
      </text>
    </svg>
  );
}
