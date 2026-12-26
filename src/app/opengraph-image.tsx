import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1f2b5e",
          color: "#ffffff",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 8, textTransform: "uppercase" }}>{site.name}</div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ fontSize: 60, lineHeight: 1.05, maxWidth: 760 }}>
            {/* one string: the image renderer rejects a div with two text children */}
            {`${site.role}. ${site.shareLine}`}
          </div>
          <div
            style={{
              width: 240,
              height: 240,
              display: "flex",
              background: "linear-gradient(160deg, #f4b38a, #8a5aa6 55%, #1f2b5e)",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
