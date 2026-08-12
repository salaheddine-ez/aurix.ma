import { ImageResponse } from "next/og";

export const alt =
  "AURIX — Business backup & data protection for Moroccan businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "Geist",
          padding: 72,
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "linear-gradient(to right, #3f3f46, #a1a1aa, #e4e4e7)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 18,
            padding: "12px 28px",
            borderRadius: 999,
            border: "1px solid rgba(95,139,255,0.4)",
            color: "#e4e4e7",
            fontSize: 24,
            letterSpacing: 4,
          }}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#d4d4d8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z" />
            <path d="M9 12l2 2 4-4" />
          </svg>
          <span>AUTOMATED BACKUP &amp; DATA PROTECTION</span>
        </div>
        <span
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: 10,
              marginTop: 40,
            }}
          >
            AURIX
          </span>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 28,
            textAlign: "center",
            maxWidth: 820,
          }}
        >
          <span
            style={{
              fontSize: 34,
              color: "#a1a1aa",
              lineHeight: 1.35,
            }}
          >
            Business backup and data protection for small and medium-sized
            businesses in Morocco.
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}