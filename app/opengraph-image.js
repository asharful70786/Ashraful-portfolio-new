/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Ashraful Momin — web designer and full stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portraitData = await readFile(
  join(process.cwd(), "public", "ashraful-hero.png"),
  "base64",
);
const portraitSrc = `data:image/png;base64,${portraitData}`;

/**
 * Generates the social sharing image.
 *
 * @returns {ImageResponse} The 1200 by 630 Open Graph image response.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          background: "#101114",
          color: "#fffdf7",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <img
          src={portraitSrc}
          alt=""
          width="1200"
          height="675"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 38%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "linear-gradient(90deg, rgba(10,11,14,0.96) 0%, rgba(10,11,14,0.82) 44%, rgba(10,11,14,0.1) 78%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "710px",
            padding: "62px 68px 58px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              color: "#abd8ff",
              fontSize: "21px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ display: "flex", width: "46px", height: "3px", background: "#abd8ff" }} />
            ashraful.in
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            <div style={{ display: "flex", fontSize: "72px", fontWeight: 800, lineHeight: 0.96 }}>
              Ashraful<br />Momin
            </div>
            <div style={{ display: "flex", width: "540px", fontSize: "29px", lineHeight: 1.25, color: "#e9e5dc" }}>
              Web Designer &amp; Full Stack Developer for growing businesses
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
