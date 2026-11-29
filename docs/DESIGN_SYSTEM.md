# Alaraf Export — Design System

Style: bold editorial logistics (two-tone giant headings, full-bleed photo cards, thin dividers).
Tokens live in `src/app/globals.css`; primitives in `src/components/ui/`. **Never hardcode colors/sizes in sections — use tokens and primitives.**

## Tokens
| Token | Value | Use |
|---|---|---|
| `ink` / `navy-900` | #0b1f3a | text, dark surfaces |
| `navy-950` | #060f1f | hero/footer |
| `accent` / `accent-dark` | #d62839 / #b81e2d | CTAs, highlights (red) |
| `paper` | #f5f4f1 | light section background |
| `muted` | #66758a | secondary text |
| `line` | ink @12% | borders/dividers |
| radius | `control` 8px, `card` 14px | |
| shadow | `card`, `float` | |

## Type scale (utilities)
`type-display` (hero H1) · `type-title` (section H2) · `type-eyebrow` (small caps label). Arabic automatically drops tracking/uppercase.

## Primitives (`@/components/ui`)
`Container` · `Section` (tone: white/paper/navy/dark) · `Heading` (title + muted second line) · `Eyebrow` · `SectionHeader` · `Button` (primary/outline/outline-light/link, md/lg, arrow) · `Field` (boxed label+input/textarea) · `PhotoCard` · `Stat`.

## Rules
- Every section = `Section` + `SectionHeader` + content.
- Section rhythm alternates white → paper → navy.
- One primary (red) CTA per viewport; secondary uses outline.
- Use logical properties (`ps-`, `ms-`, `rtl:`) for RTL.
