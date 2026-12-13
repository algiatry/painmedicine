# PainMedicine.com brand kit

The open book doubles as a person with raised arms. The mint pages and amber circle sit on a deep teal tile.

## Tokens

| Token | Value | Use |
|---|---|---|
| Teal | `#0f766e` | links and buttons |
| Deep teal | `#103d3c` | tile, header and theme color |
| Ink | `#0f172a` | headlines |
| Muted | `#475569` | secondary type |
| Paper | `#f4f8f7` | share cards |
| Type | Source Sans 3 | site + wordmark |

On the site these are semantic tokens in `src/app/globals.css` (`ink`, `body`, `muted`, `subtle`, `faint`, `line`, `surface`, `sunken`, `paper`, `brand`, `brand-strong`, plus `note-*` and `caution-*` for callouts). Components use `text-ink`, `border-line`, `bg-surface` and so on; dark mode is a remap of the tokens, so new markup should not need `dark:` variants. Figures keep their own light palette on `.figure-plate`.

Canonical path lives in `src/lib/brand.ts`. Raster pipeline: `npm run brand` (`scripts/render-brand-assets.py`). Keep those two in sync.

## Files

| File | Role |
|---|---|
| `src/app/icon.svg` | Favicon (vector) |
| `src/app/favicon.ico` | 16/32/48 fallback |
| `src/app/apple-icon.png` | iOS home screen (180, square — iOS masks) |
| `public/icon-192.png` | PWA |
| `public/icon-512.png` | PWA + schema.org logo |
| `public/icon-512-maskable.png` | Android adaptive (safe zone) |
| `public/brand/mark.svg` | Stable logo URL |
| `public/brand/social.png` | Circle-cropped avatars (X, GitHub, LinkedIn) |
| `src/app/opengraph-image.tsx` | 1200×630 share card |
| `src/app/twitter-image.tsx` | Same card, `summary_large_image` |
| `src/components/BrandMark.tsx` | Shared header and footer mark |

## Rules

Keep the amber circle and two mirrored mint curves together on the deep teal tile. Use at least 16px for digital icons. Regenerate the raster assets with `npm run brand`.
