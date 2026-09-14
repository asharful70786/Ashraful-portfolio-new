import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Generates the Apple touch icon.
 *
 * @returns {ImageResponse} The Apple touch icon response.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          borderRadius: "36px",
          background: "#101114",
          color: "#abd8ff",
          fontFamily: "Arial, sans-serif",
          fontSize: "88px",
          fontWeight: 800,
          letterSpacing: "-0.08em",
        }}
      >
        AM
      </div>
    ),
    size,
  );
}
