import { ImageResponse } from "next/og";

// Required for `output: export` — generate this image once at build time.
export const dynamic = "force-static";

export const alt = "Pro-Fast Sheet Metal & Ductwork — Precision HVAC & Sheet Metal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A1A30",
          backgroundImage:
            "radial-gradient(900px 600px at 85% -10%, rgba(200,16,46,0.30), transparent 60%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        {/* mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <path d="M10 48 L26 14 L34 14 L18 48 Z" fill="#C8102E" />
            <path d="M22 48 L38 14 L46 14 L30 48 Z" fill="#FFFFFF" />
            <path d="M34 48 L50 14 L58 14 L42 48 Z" fill="#C8102E" />
          </svg>
          <div
            style={{
              color: "#C9CED6",
              fontSize: 26,
              letterSpacing: 6,
              fontWeight: 600,
            }}
          >
            PRO-FAST
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#C8102E",
              fontSize: 24,
              letterSpacing: 4,
              fontWeight: 700,
              marginBottom: 18,
            }}
          >
            SHEET METAL &amp; DUCTWORK · METROWEST MA
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              color: "#FFFFFF",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            <div>Precision HVAC &amp; Sheet Metal —</div>
            <div style={{ color: "#C8102E" }}>Done Fast, Done Right.</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 28,
          }}
        >
          <div style={{ color: "#C9CED6", fontSize: 28 }}>
            Residential &amp; Commercial · Licensed &amp; Insured
          </div>
          <div style={{ color: "#FFFFFF", fontSize: 34, fontWeight: 700 }}>
            508-981-7055
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
