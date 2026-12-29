import type { ReactNode } from "react";
import { engraving as ink, NerveTrace } from "./Engraving";
import { SiteMarker } from "./marks";

/**
 * Schematic human figure, front or back view, drawn in the site's figure
 * legend. Renders as a <g> in a nominal 220x460 space — position it inside
 * your figure's <svg> with a transform, and address pain sites by anchor
 * name so condition pages stay consistent.
 */

export const BODY_W = 220;
export const BODY_H = 460;

const SHARED_ANCHORS = {
  head: [110, 40],
  neck: [110, 74],
  shoulderL: [76, 100],
  shoulderR: [144, 100],
  elbowL: [58, 170],
  elbowR: [162, 170],
  handL: [46, 252],
  handR: [174, 252],
  hipL: [93, 228],
  hipR: [127, 228],
  kneeL: [88, 324],
  kneeR: [132, 324],
  ankleL: [85, 412],
  ankleR: [135, 412],
  footL: [82, 432],
  footR: [138, 432],
} as const;

const FRONT_ANCHORS = {
  ...SHARED_ANCHORS,
  chest: [110, 132],
  abdomen: [110, 184],
} as const;

const BACK_ANCHORS = {
  ...SHARED_ANCHORS,
  upperBack: [110, 128],
  lowBack: [110, 196],
  gluteL: [95, 240],
  gluteR: [125, 240],
} as const;

export type FrontAnchor = keyof typeof FRONT_ANCHORS;
export type BackAnchor = keyof typeof BACK_ANCHORS;

type Mark<A extends string> = { at: A; size?: "sm" | "md" };

// Draw both halves from one contour. The centerline is deliberately open
// so the mirrored edges do not draw a seam down the face or torso.
const outline = `M110 12 C95 12 87 23 88 40
  Q82 38 89 53 L93 54 Q94 61 98 65 L97 77
  C85 88 69 82 62 98 Q58 105 58 123
  C52 137 53 150 49 164 C40 181 44 203 40 230
  L34 248 Q33 253 37 252 L40 244
  L38 262 Q39 266 42 262 L44 267 Q46 269 48 265
  Q51 267 52 261 L55 245 L53 232
  C58 207 67 189 67 171 Q73 152 75 131
  C82 153 83 174 77 193 Q70 214 70 244
  C69 276 77 291 76 316 Q75 323 77 332
  C68 361 80 386 78 408 L77 418 L68 431
  Q66 437 74 438 L87 439 Q94 439 93 431 L92 418
  C91 392 104 368 99 341 Q98 332 101 320
  C99 293 110 272 110 237`;

function Silhouette({ back = false }: { back?: boolean }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {[false, true].map(mirror => (
        <g key={String(mirror)} transform={mirror ? "translate(220 0) scale(-1 1)" : undefined}>
          <path d={outline} fill={ink.paper} stroke={ink.edge} strokeWidth="1.9" />
          <path fill={ink.shade} d="M91 32 Q94 20 106 16 Q91 33 97 52 Q90 47 91 32
            M65 102 Q70 91 87 90 Q66 105 63 126 Z
            M75 125 Q77 176 58 198 Q71 158 67 136 Z
            M79 131 Q90 154 87 178 L77 202 Q87 164 79 131
            M74 226 Q75 280 88 304 Q78 304 74 263 Z
            M78 342 Q73 363 84 387 L86 354 Z
            M94 390 Q94 371 98 351 Q101 372 94 390" />
          <g fill="none" stroke={ink.contour} strokeWidth="1.25">
            <path d="M66 112 Q60 117 60 129 M61 132 Q64 151 55 164
              M50 176 Q49 190 46 205 M60 180 L49 226 M42 234 L50 235
              M42 261 L44 249 M48 262 L49 249 M80 409 Q84 414 89 411
              M76 435 L78 431 M82 437 L83 432" />
            {back ? (
              <path d="M96 56 Q103 64 110 62 M101 67 Q98 83 81 93
                M108 97 Q96 110 81 104 Q84 124 99 137 Q103 116 108 97
                M82 139 Q93 147 102 168 M84 189 Q94 198 103 200
                M78 222 Q91 211 104 219 M74 239 Q90 249 105 241
                M86 252 Q88 285 82 309 M100 259 Q93 293 95 311
                M81 320 Q88 324 96 320 M82 334 Q92 343 85 368
                M95 337 Q100 356 89 374 L86 404" />
            ) : (
              <path d="M94 39 Q99 36 104 39 M96 43 L102 44 M101 60 Q106 65 110 65
                M99 69 L107 92 M107 96 Q91 89 77 94 M75 121 Q82 132 97 131
                M83 144 Q92 150 98 160 M82 193 Q99 202 105 217
                M80 226 Q101 258 95 295 M76 254 Q77 283 85 303
                M81 313 Q88 308 96 314 L93 325 Q88 331 82 324 Z
                M85 337 Q80 364 86 400 M95 338 Q96 356 91 374" />
            )}
          </g>
          <path d="M63 109 l7 -9 M63 114 l10 -13 M64 118 l10 -13
            M77 269 l6 11 M78 277 l7 12 M80 286 l6 10
            M78 349 l5 8 M78 357 l5 8 M79 365 l5 8"
            fill="none" stroke={ink.light} strokeWidth="1.1" />
        </g>
      ))}
      <path d={back ? "M110 78 V193 M110 214 V237" : "M109 45 L107 51 H111 M106 56 H114 M110 104 V129 M109 175 h2"}
        fill="none" stroke={ink.contour} strokeWidth="1.4" />
    </g>
  );
}

/** The sciatic path: low back, through the buttock, down the back of the leg. */
function SciaticOverlay({ side }: { side: "left" | "right" }) {
  const d =
    side === "right"
      ? "M116 198 C124 212 128 224 128 242 L132 324 L135 410"
      : "M104 198 C96 212 92 224 92 242 L88 324 L85 410";
  return <NerveTrace d={d} width={4} />;
}

export function BodyFront({
  marks = [],
  children,
}: {
  marks?: Mark<FrontAnchor>[];
  /** Extra overlays in the same 220x460 space. */
  children?: ReactNode;
}) {
  return (
    <g>
      <Silhouette />
      {children}
      {marks.map((m) => {
        const [x, y] = FRONT_ANCHORS[m.at];
        return <SiteMarker key={m.at} x={x} y={y} size={m.size} />;
      })}
    </g>
  );
}

export function BodyBack({
  marks = [],
  sciatic,
  children,
}: {
  marks?: Mark<BackAnchor>[];
  /** Draw the sciatic nerve path down one leg (teal). */
  sciatic?: "left" | "right";
  children?: ReactNode;
}) {
  return (
    <g>
      <Silhouette back />
      {sciatic && <SciaticOverlay side={sciatic} />}
      {children}
      {marks.map((m) => {
        const [x, y] = BACK_ANCHORS[m.at];
        return <SiteMarker key={m.at} x={x} y={y} size={m.size} />;
      })}
    </g>
  );
}
