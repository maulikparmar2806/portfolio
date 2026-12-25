import { ImageResponse } from "next/og";

export const alt = "Maulik Parmar — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK_PILLS = ["Python", "Django", "FastAPI", "AWS & Azure", "AI / LLM", "Docker"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.12), transparent 45%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            <span
              style={{
                fontSize: "20px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#34d399",
              }}
            >
              ~/maulik/portfolio
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              backgroundColor: "rgba(16, 185, 129, 0.1)",
              color: "#34d399",
              fontSize: "18px",
            }}
          >
            Available for Freelance & Contract
          </div>
        </div>

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "76px", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            Maulik Parmar
          </div>
          <div style={{ fontSize: "34px", fontWeight: 600, color: "#34d399" }}>
            Software Engineer · Backend, Cloud & AI Systems
          </div>
          <div style={{ fontSize: "24px", color: "#a1a1aa", maxWidth: "900px", lineHeight: 1.4 }}>
            Building scalable APIs, resilient cloud infrastructure, and production LLM workflows.
          </div>
        </div>

        {/* Bottom stack pills */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {STACK_PILLS.map((pill) => (
              <div
                key={pill}
                style={{
                  padding: "10px 18px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  color: "#e4e4e7",
                  fontSize: "19px",
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div style={{ fontSize: "19px", color: "#71717a" }}>Ahmedabad, India</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
