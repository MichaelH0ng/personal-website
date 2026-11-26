import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { content } from "@/config/content";

// Link-preview card shown when the site is shared (LinkedIn, iMessage, Slack, email).
// Generated once at build time. Applies to every page that doesn't define its own.

export const alt = `${content.name}, ${content.hero.eyebrow}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview is drawn outside the browser, so it can't read the CSS tokens in globals.css.
// These mirror them: background, green-950, green-900, accent, accent-soft, muted.
const tokens = {
  ink: "#000000",
  deep: "#052e16",
  dark: "#14532d",
  accentMid: "#16a34a",
  accentSoft: "#86efac",
  muted: "#d1d5db",
  text: "white",
};

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/MichaelHong_OCOBHeadshot.jpeg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 72px",
          background: `linear-gradient(135deg, ${tokens.ink} 0%, ${tokens.deep} 60%, ${tokens.dark} 100%)`,
          color: tokens.text,
        }}
      >
        <div
          style={{
            display: "flex",
            width: 320,
            height: 320,
            borderRadius: 9999,
            padding: 8,
            background: `linear-gradient(135deg, ${tokens.accentSoft}, ${tokens.accentMid})`,
            flexShrink: 0,
          }}
        >
          <img
            src={photoSrc}
            width={304}
            height={304}
            alt=""
            style={{ borderRadius: 9999, objectFit: "cover", objectPosition: "center 10%" }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 28, color: tokens.accentSoft, marginBottom: 16, lineHeight: 1.3 }}>
            {content.hero.eyebrow.split(", ").map((part) => (
              <div key={part}>{part}</div>
            ))}
          </div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, marginBottom: 24 }}>{content.name}</div>
          <div style={{ fontSize: 32, color: tokens.muted, lineHeight: 1.4, maxWidth: 640 }}>
            Business meets tech. Building toward a career in music technology.
          </div>
        </div>
      </div>
    ),
    size
  );
}
