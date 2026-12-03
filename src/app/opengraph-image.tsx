import { ImageResponse } from "next/og";

export const alt = "Nikshad Ali — Senior Frontend Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          backgroundColor: "#090a0c",
          color: "#f3f0e8",
          padding: "64px 72px",
          border: "2px solid rgba(243, 240, 232, 0.14)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#e89d5a",
            fontFamily: "monospace",
          }}
        >
          <span>NIKSHAD ALI · SENIOR FRONTEND ENGINEER</span>
          <span>REACT · NEXT.JS · TYPESCRIPT</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Frontend architecture built for scale, speed, and clarity.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#9ca3af",
              maxWidth: 960,
            }}
          >
            6+ years delivering multi-tenant SaaS platforms, high-craft Next.js
            websites, and AI-powered web products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 48,
            borderTop: "1px solid rgba(243, 240, 232, 0.14)",
            paddingTop: 28,
            fontSize: 20,
            fontFamily: "monospace",
            color: "#f3f0e8",
          }}
        >
          <span>36-Module Enterprise SaaS</span>
          <span>~75% Fewer API Calls</span>
          <span>100K+ Table Rows</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
