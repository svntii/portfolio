import { ImageResponse } from "next/og";

export { excerpt, formatDate } from "./format";

// Link-preview cards (Open Graph and X) drawn at build time, in the site's
// look: black, a purple aurora, a few stars, and the page's title.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// The bundled font has no emoji, and fetching emoji images at build time
// can fail, so titles drop them for the card.
export function plainTitle(title: string) {
  return title
    .replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}‍️]/gu, "")
    .replace(/\s+:/g, ":")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// Kept clear of the text so no star lands on a letter.
const stars = [
  [36, 36, 3], [560, 28, 2], [1010, 90, 3], [1150, 230, 2], [1120, 330, 4],
  [1080, 470, 3], [640, 478, 2], [760, 596, 3], [30, 600, 2], [1160, 120, 2],
];

export function ogCard({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  const text = plainTitle(title);
  const size = text.length > 48 ? 60 : text.length > 28 ? 72 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#f5f5f5",
          backgroundColor: "#000",
          backgroundImage:
            "radial-gradient(circle at 12% 8%, rgba(138,43,226,0.45), transparent 55%), radial-gradient(circle at 92% 90%, rgba(179,136,255,0.28), transparent 50%)",
          position: "relative",
        }}
      >
        {stars.map(([x, y, r], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r * 2,
              height: r * 2,
              borderRadius: r,
              backgroundColor: i % 2 ? "#d1b3ff" : "#b388ff",
              opacity: 0.7,
            }}
          />
        ))}
        <div
          style={{
            display: "flex",
            fontSize: 30,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#b388ff",
          }}
        >
          {kicker}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: size,
              lineHeight: 1.1,
              letterSpacing: -1,
              maxWidth: 1000,
            }}
          >
            {text}
          </div>
          <div
            style={{
              display: "flex",
              width: 120,
              height: 6,
              marginTop: 28,
              borderRadius: 3,
              backgroundImage: "linear-gradient(90deg, #b388ff, #8a2be2)",
            }}
          />
          {subtitle && (
            <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#b0b0b0" }}>
              {subtitle}
            </div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
            color: "#d1b3ff",
          }}
        >
          <span>Santiago Rodriguez</span>
          <span>svntiiago.com</span>
        </div>
      </div>
    ),
    ogSize
  );
}
