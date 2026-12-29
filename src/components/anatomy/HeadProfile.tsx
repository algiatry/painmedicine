import type { ReactNode } from "react";
import { engraving as ink } from "./Engraving";
import { SiteMarker } from "./marks";

/**
 * Head in profile, facing left — the canvas for migraine and headache
 * figures. Renders as a <g> in a nominal 240x280 space with addressable
 * anchors for the classic pain sites.
 */

export const HEAD_W = 240;
export const HEAD_H = 280;

const ANCHORS = {
  temple: [104, 96],
  orbit: [78, 110],
  crown: [136, 30],
  occiput: [206, 116],
  neckTop: [186, 210],
  jaw: [104, 170],
  sinus: [76, 134],
} as const;

export type HeadAnchor = keyof typeof ANCHORS;

export function HeadProfile({
  marks = [],
  children,
}: {
  marks?: { at: HeadAnchor; size?: "sm" | "md" }[];
  children?: ReactNode;
}) {
  return (
    <g>
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M119 232 Q130 203 114 185 Q109 179 98 181 L76 184
          Q62 185 64 172 L66 165 Q56 162 62 155 Q55 152 60 146
          L61 141 L49 138 Q44 136 48 130 L60 110
          Q64 105 57 98 C54 65 72 30 109 18
          C157 2 210 23 221 72 C233 120 208 142 195 162
          Q180 190 208 232 Z" fill={ink.paper} stroke={ink.edge} strokeWidth="2"/>
        <path d="M149 16 Q201 21 218 73 Q225 104 208 135
          Q189 159 184 173 Q177 202 201 229 H179
          Q169 193 168 159 Q196 139 201 105 Q213 37 149 16
          M79 179 Q104 171 139 152 L123 187 L113 180 Z
          M65 104 Q81 92 95 108 Q82 102 65 111 Z" fill={ink.shade}/>
        <g stroke={ink.contour} strokeWidth="1.35" fill="none">
          <path d="M67 88 Q85 79 98 95 M66 99 Q78 94 91 100
            M66 109 Q77 103 88 111 Q76 115 66 109 M72 117 Q88 123 98 110
            M60 139 Q69 134 72 139 M62 155 L76 154 M66 165 L74 165
            M111 180 Q137 170 143 146 M95 129 Q117 120 134 127
            M146 132 C141 109 169 109 166 125 Q164 141 153 144 Q147 143 147 138
            M150 125 Q155 115 161 123 L155 136
            M149 146 Q150 176 126 213 M161 147 Q165 193 145 227
            M174 153 Q173 191 188 222"/>
        </g>
        <path d="M91 35 Q121 13 162 25 M160 29 Q198 39 205 78
          M207 85 Q208 122 180 148 M202 112 Q198 128 177 144
          M118 175 l12 -5 M120 178 l9 -4 M122 181 l6 -3
          M181 170 l9 -10 M180 177 l7 -9 M180 183 l6 -8 M181 189 l5 -7
          M181 196 l5 -7 M183 202 l5 -6 M185 208 l5 -6 M188 214 l5 -6"
          fill="none" stroke={ink.light} strokeWidth="1.2"/>
      </g>
      {children}
      {marks.map((m) => {
        const [x, y] = ANCHORS[m.at];
        return <SiteMarker key={m.at} x={x} y={y} size={m.size} />;
      })}
    </g>
  );
}
