import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";
import { loadFonts, MARK_URI, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = `${SITE.shortName} — ${SITE.tagline}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpengraphImage() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      background: "#072e32", color: "#fffdee", fontFamily: "Source Sans 3",
      padding: "72px 80px", fontWeight: 700,
    }}>
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
        {Array.from({ length: 32 }, (_, i) => (
          <path key={i} fill="none" stroke={i % 5 === 0 ? "#ffb88c" : "#70cabb"}
            strokeWidth="1.6" opacity="0.75"
            d={`M ${730 + i * 9} 640 C ${682 + i * 16} ${260 + i * 8}, ${1340 - i * 16} ${460 - i * 10}, ${1040 + i * 8} -10`} />
        ))}
      </svg>
      <div style={{ display: "flex", alignItems: "center", fontSize: 42, letterSpacing: "-1px" }}>
        <img src={MARK_URI} width={68} height={68} alt="" style={{ marginRight: 18 }} />
        {SITE.shortName}
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 94, fontSize: 74, lineHeight: 1.1, letterSpacing: "-2px" }}>
        {SITE.tagline.split(/(?<=\.) /).map((line, i) => (
          <span key={line} style={{ color: i ? "#ffb88c" : "#fffdee" }}>{line}</span>
        ))}
      </div>
      <div style={{ marginTop: "auto", fontSize: 28, fontWeight: 600, color: "#b4f6df", letterSpacing: "3px" }}>
        INDEPENDENT PATIENT GUIDES
      </div>
    </div>,
    { ...OG_SIZE, fonts: await loadFonts() },
  );
}
