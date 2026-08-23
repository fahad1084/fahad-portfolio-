import { ImageResponse } from "next/og";

export const alt = "Muhammad Fahad Noor — Flutter & Frontend Developer";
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
          justifyContent: "center",
          padding: "80px",
          background: "#0A0C12",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 700,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(45,212,196,0.25) 0%, rgba(45,212,196,0) 70%)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 14,
              border: "2px solid rgba(45,212,196,0.5)",
              background: "rgba(45,212,196,0.12)",
              color: "#2DD4C4",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            FN
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#2DD4C4",
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            Available for freelance &amp; internships
          </div>
        </div>

        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            color: "#EDEDF2",
            lineHeight: 1.05,
            display: "flex",
            marginBottom: 24,
          }}
        >
          Muhammad Fahad Noor
        </div>

        <div
          style={{
            fontSize: 30,
            color: "#8A8D9A",
            display: "flex",
            maxWidth: 900,
          }}
        >
          Flutter &amp; Frontend Developer
        </div>

        <div
          style={{
            fontSize: 24,
            color: "#565B6E",
            display: "flex",
            marginTop: 12,
          }}
        >
          Final year CS student · Building Vertex Flow, an automated ML platform
        </div>
      </div>
    ),
    { ...size }
  );
}
