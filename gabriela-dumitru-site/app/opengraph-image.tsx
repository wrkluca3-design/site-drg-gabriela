import { ImageResponse } from "next/og";

// SKILL #56 — Dynamic OG image cu brand & identity.
// Generat la runtime (Edge), nu static. Fiecare share = imagine proaspătă.
export const runtime = "edge";
export const alt = "Gabriela Dumitru — Psiholog & Sexolog București";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #F5EDE4 0%, #FBF6EF 60%, #E8B86D 150%)",
          padding: 80,
          fontFamily: "serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: "#D4A574"
            }}
          />
          <span
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#D4A574",
              fontWeight: 500
            }}
          >
            Psiholog & Sexolog · București
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontSize: 88,
              lineHeight: 1.05,
              color: "#1A1A1A",
              fontWeight: 400,
              letterSpacing: -1
            }}
          >
            Intimitate fără{" "}
            <span style={{ fontStyle: "italic", color: "#D4A574", fontWeight: 600 }}>
              tabuuri.
            </span>
          </div>
          <div
            style={{
              fontSize: 52,
              lineHeight: 1.1,
              color: "#1A1A1A",
              fontWeight: 300,
              opacity: 0.75
            }}
          >
            Minte liberă. Viață autentică.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            color: "#1A1A1A"
          }}
        >
          <span style={{ fontWeight: 500 }}>Gabriela Dumitru</span>
          <span style={{ opacity: 0.5, fontSize: 22 }}>drgabriela.ro</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
