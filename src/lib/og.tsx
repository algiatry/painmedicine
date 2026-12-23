import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND, MARK } from "@/lib/brand";
import { SITE } from "@/lib/site";
import { emblemDataUri } from "@/lib/emblems";

// Keep the static social frame aligned with the light journal plate.
const FRAME = {
  paper: "#faf9f6",
  surface: "#fdfcfa",
  line: "#e5e4df",
  ink: "#1c1e21",
  muted: "#4b525a",
  accent: BRAND.tealDark,
};

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const FONT_DIR = join(process.cwd(), "src", "assets", "og");

export async function loadFonts() {
  const [regular, semibold, bold] = await Promise.all([
    readFile(join(FONT_DIR, "SourceSans3-Regular.ttf")),
    readFile(join(FONT_DIR, "SourceSans3-SemiBold.ttf")),
    readFile(join(FONT_DIR, "SourceSans3-Bold.ttf")),
  ]);
  return [
    { name: "Source Sans 3", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Source Sans 3", data: semibold, weight: 600 as const, style: "normal" as const },
    { name: "Source Sans 3", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="${MARK.tile}"/><circle cx="9.5" cy="9" r="3.6" fill="${MARK.point}"/><path d="${MARK.path}" fill="none" stroke="${MARK.lines}" stroke-width="${MARK.stroke}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const MARK_URI = `data:image/svg+xml,${encodeURIComponent(MARK_SVG)}`;

export async function brandCard({
  eyebrow,
  title,
  subline,
  emblemSlug,
}: {
  eyebrow: string;
  title: string;
  subline?: string;
  /** Article signature emblem (lib/emblems.ts), shown in a panel on the right. */
  emblemSlug?: string;
}) {
  const fonts = await loadFonts();
  const emblem = emblemSlug ? emblemDataUri(emblemSlug, 190) : null;
  const titleSize = title.length > 70 ? 52 : title.length > 40 ? 60 : 72;
  const textWidth = emblem ? 760 : 980;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: FRAME.paper,
          fontFamily: "Source Sans 3",
          position: "relative",
        }}
      >
        <div
          style={{
            width: 1200,
            height: 10,
            background: FRAME.accent,
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            padding: "58px 72px 48px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 700,
              color: FRAME.accent,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 700,
              color: FRAME.ink,
              letterSpacing: "-1.5px",
              lineHeight: 1.1,
              marginTop: 26,
              maxWidth: textWidth,
            }}
          >
            {title}
          </div>

          {subline ? (
            <div
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 400,
                color: FRAME.muted,
                lineHeight: 1.4,
                marginTop: 24,
                maxWidth: emblem ? 760 : 860,
              }}
            >
              {subline}
            </div>
          ) : null}

          {emblem ? (
            <div
              style={{
                position: "absolute",
                top: 120,
                right: 72,
                width: 264,
                height: 264,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: FRAME.surface,
                borderRadius: 8,
                border: `2px solid ${FRAME.line}`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={emblem} width={190} height={190} alt="" />
            </div>
          ) : null}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "auto",
              paddingTop: 18,
              borderTop: `2px solid ${FRAME.line}`,
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 30,
                fontWeight: 700,
                color: FRAME.ink,
                letterSpacing: "-0.4px",
              }}
            >
              {SITE.shortName}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MARK_URI} width={56} height={56} alt="" />
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
