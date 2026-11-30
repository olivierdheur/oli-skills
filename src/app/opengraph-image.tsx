import { ImageResponse } from "next/og";

export const alt = "Skills Mixer — skills browser for AI agents";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#fafafa",
          padding: "80px",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.03em" }}>Skills Mixer</div>
        <div style={{ marginTop: 24, fontSize: 36, color: "#d4d4d8" }}>
          Skills browser for AI agents
        </div>
      </div>
    ),
    { ...size }
  );
}
