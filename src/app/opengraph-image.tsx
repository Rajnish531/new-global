import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.tagline}`;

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
          background: "linear-gradient(135deg, #080b10 0%, #101927 55%, #16223a 100%)",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#08c8d4",
              fontSize: 34,
              fontWeight: 800,
              color: "#080b10",
            }}
          >
            GI
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.5px",
              color: "#ffffff",
            }}
          >
            GLOBAL INFOSOFT
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              color: "#ffffff",
              maxWidth: 940,
            }}
          >
            Technology That Moves Your Business Forward.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#9fb0c6",
              maxWidth: 900,
            }}
          >
            Websites, custom software, ERP and CRM systems for ambitious
            companies worldwide.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 24,
            color: "#7f8fa6",
          }}
        >
          <span
            style={{
              display: "flex",
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#08c8d4",
            }}
          />
          globalinfosofts.com
        </div>
      </div>
    ),
    size
  );
}
