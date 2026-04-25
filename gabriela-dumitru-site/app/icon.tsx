import { ImageResponse } from "next/og";

// Dynamic favicon with brand identity
export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #E8B86D 0%, #D4A574 100%)",
          borderRadius: 8,
          fontSize: 22,
          fontWeight: 600,
          color: "#1A1A1A",
          fontFamily: "serif"
        }}
      >
        G
      </div>
    ),
    { ...size }
  );
}
