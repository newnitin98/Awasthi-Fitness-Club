import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Awasthi Fitness Club — Strength Has a Home.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0D0D0D",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Red accent top bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background: "#E31E24",
          }}
        />

        {/* Gym name */}
        <div
          style={{
            fontSize: 32,
            color: "#E31E24",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: 24,
            fontWeight: 700,
          }}
        >
          AWASTHI FITNESS CLUB
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 72,
            color: "#FFFFFF",
            fontWeight: 900,
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          Strength Has a Home.
        </div>

        {/* Location */}
        <div
          style={{
            fontSize: 24,
            color: "#9CA3AF",
            marginTop: 32,
            letterSpacing: "0.1em",
          }}
        >
          Jabalpur · Since 2002 · 4.6★ Google Rating
        </div>

        {/* Bottom accent */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "#E31E24",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
