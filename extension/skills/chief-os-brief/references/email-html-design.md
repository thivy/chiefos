# Email HTML Design

Outlook summary from current JSON ([rendering rules](output-briefing.md#2-render)).

## Look

Use [Palette](palette.md) inline hex (no `oklch` or alpha): Warm Paper page, Ink text/links, solid Hairline and Muted text. Apply [card surfaces](card.md#surface) across email, calendar, chat and recaps. `border-radius:6px`; no corner marks or toggles.

## Markup

- Tables only: `role="presentation" cellpadding="0" cellspacing="0" border="0"`. Cell `padding` for spacing; inline critical styles everywhere. No margins, grid, flexbox, pseudo-elements, JavaScript, webfonts, SVG, background or data-URL images, gradients, dark surfaces or fixed heights.
- Outer 100% table; wrap all (hidden preheader through footer) in one `align="center" width="680" style="width:100%; max-width:680px;"` wrapper. Nested tables `width="100%"` only.
- Every text cell inline: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`. No base `font-size`; `em`/weight/line-height: page heading 1.875/600/1.1, section heading 1.125/600/1.25, card title 0.875/600/1.25, metadata 0.75 Muted. Body `line-height:1.5`.
- Subjects/links `word-break:break-word`; document `lang="en"` and meaningful `<title>`.

## Content

1. Quiet `Daily Assistant` label, greeting and local date.
2. Overview (White, 1px hairline border, no shadow).
3. Tasks (White, compact rows split by hairlines; `[ ]` active, `[x]` completed in the plain-text alternative).
4. Email, Calendar, Teams Chat, Meeting Recaps: heading then content-height cards (metadata, subject, summary, author name above role). For actions add a full-width hairline, `Next step` and recommended action. Strike through completed actions. Use muted empty states.

Verified absolute `https://` only: link subject (Ink, 600, underlined, accessible label e.g. `Open email: <subject>`); otherwise plain text. Never convey status by colour alone. Image attachment only, never inline.
