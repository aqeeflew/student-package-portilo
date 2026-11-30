import { ImageResponse } from "next/og";
import { config } from "@/portfolio.config";

export const dynamic = "force-static";
export const alt = `${config.fullName} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview card (WhatsApp, LinkedIn, X) generated at build time from portfolio.config.ts. */
export default function OgImage() {
  const { accent, accent2 } = config.theme;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px 88px",
          background: "#0b1020",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: accent, fontWeight: 700, letterSpacing: 4 }}>PORTFOLIO</div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 84, fontWeight: 800, letterSpacing: -2, color: "#fff" }}>
          {config.fullName}
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 38, color: accent2, fontWeight: 600 }}>
          {config.roles.slice(0, 2).join(" · ")}
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 26, color: "#94a3b8" }}>{config.location}</div>
      </div>
    ),
    size
  );
}
