# Palette

Use only these colours for the briefing app and summary email. Prefer `oklch` in the app, with hex fallbacks. Use inline hex in email.

| Token | Web property | Source | Hex | Use |
|---|---|---|---|---|
| Warm Paper | `--background` | `oklch(0.978 0.013 56.256)` | `#fff6f0` | Page background |
| Ink | `--foreground` | `oklch(0.258 0.038 59.8)` | `#311f10` | Text, icons, corner dots |
| White | `--card` | `oklch(1 0 0)` | `#ffffff` | Summary and non-item cards |
| Sage | `--card-sage` | `oklch(0.857 0.05 122.449)` | `#cad6b2` | Card |
| Lemon | `--card-lemon` | `oklch(0.915 0.09 90.159)` | `#fae19d` | Card |
| Lilac | `--card-lilac` | `oklch(0.824 0.036 303.716)` | `#cac0d9` | Card |
| Sand | `--card-sand` | `oklch(0.856 0.051 67.059)` | `#e7caad` | Card |
| Sky | `--card-sky` | `oklch(0.858 0.045 237.412)` | none | Reserved |
| Blush | `--card-blush` | `oklch(0.853 0.047 17.284)` | none | Reserved |
| Focus ring | `--ring` | `oklch(0.705 0.015 286.067)` | `#b0aeb6` | Web keyboard focus |
| Avatar | `--avatar` | `oklch(0.987 0.022 95.277)` | `#fffbeb` | Web empty avatar |

## Tints

Use Ink alpha, never separate greys. Use solid fallbacks only without alpha support.

| Tint | Ink | Solid | Use |
|---|---:|---|---|
| Card border | 5% | | Outline |
| Hairline | 10% | `#f5ebe3` | Rules |
| Muted text | 60% | `#76685e` | Captions and metadata |
| Body text | 70% | | Card summaries |

## Rules

Pastels are surfaces only. Use Ink for text and icons on pastels. Restrict Muted text to White and Warm Paper. Exclude Sky and Blush from rotations.
