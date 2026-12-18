import { ImageResponse } from "next/og";
import { SITE_CONTENT } from "@/data/content";

export const alt = `${SITE_CONTENT.profile.name} — ${SITE_CONTENT.profile.title}`;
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
          backgroundColor: "#FFFBF2",
          padding: "56px",
          border: "10px solid #111115",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                backgroundColor: "#C6FF3D",
                border: "4px solid #111115",
                borderRadius: "12px",
                padding: "8px 18px",
                fontSize: 24,
                fontWeight: 800,
                color: "#111115",
              }}
            >
              MS // WORKBENCH
            </div>
            <div
              style={{
                backgroundColor: "#FFD21F",
                border: "4px solid #111115",
                borderRadius: "999px",
                padding: "8px 20px",
                fontSize: 20,
                fontWeight: 700,
                color: "#111115",
              }}
            >
              Jaipur, Rajasthan
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#2F5BFF",
              border: "4px solid #111115",
              borderRadius: "999px",
              padding: "8px 20px",
              fontSize: 20,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            Available for immediate joining
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 0.98,
              color: "#111115",
              letterSpacing: "-0.03em",
            }}
          >
            {SITE_CONTENT.profile.name}
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: "#2F5BFF",
            }}
          >
            {SITE_CONTENT.profile.title}
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#4A4A57",
              maxWidth: "960px",
            }}
          >
            {SITE_CONTENT.profile.tagline}
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          {["4+ yrs frontend", "6 key products", "React · Next · Angular", "Fintech & Payment UI"].map(
            (chip, i) => (
              <div
                key={chip}
                style={{
                  backgroundColor:
                    i === 0 ? "#C6FF3D" : i === 1 ? "#FF5A4F" : i === 2 ? "#FFD21F" : "#FFFFFF",
                  border: "4px solid #111115",
                  borderRadius: "12px",
                  padding: "10px 20px",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#111115",
                }}
              >
                {chip}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
