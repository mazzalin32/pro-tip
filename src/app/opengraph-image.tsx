import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Agasaro - A Birthday Masterpiece";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f0f0f 0%, #1a0a2e 50%, #0f0f0f 100%)",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Decorative border */}
        <div
          style={{
            position: "absolute",
            inset: "20px",
            border: "1px solid rgba(212, 175, 55, 0.4)",
            borderRadius: "4px",
          }}
        />
        {/* Glow orb */}
        <div
          style={{
            position: "absolute",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)",
            borderRadius: "50%",
          }}
        />
        {/* Title */}
        <div
          style={{
            fontSize: "72px",
            fontWeight: "bold",
            color: "#d4af37",
            letterSpacing: "0.05em",
            textAlign: "center",
            marginBottom: "16px",
            textShadow: "0 0 40px rgba(212,175,55,0.5)",
          }}
        >
          Agasaro
        </div>
        {/* Divider */}
        <div
          style={{
            width: "120px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #d4af37, transparent)",
            marginBottom: "20px",
          }}
        />
        {/* Subtitle */}
        <div
          style={{
            fontSize: "28px",
            color: "rgba(255,255,255,0.75)",
            letterSpacing: "0.15em",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          A Birthday Masterpiece
        </div>
      </div>
    ),
    { ...size }
  );
}
