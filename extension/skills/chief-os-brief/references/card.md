# Card

Use [Palette](palette.md) for briefing cards. Never nest cards. Align row tops and heights. Follow the [app](output-html-design.md) or [email](email-html-design.md) rules for layout and effects.

## Surface

Use a small corner radius and faint Ink outline (Card border). No gradients.

- Task cards: cycle Sage, Lemon, Lilac, Sand in reading order, never by status.
- Taskless items and supporting cards: White. Overviews have no shadow.

## Parts and Order

Include available parts in order:

1. **Corner marks:** app item cards and app Overview only. Place 2 × 2 round Ink dots behind text at each corner, reduced opacity. Hide the inward dot (row-major indices 3, 2, 1, 0 in reading order).
2. **Header:** one or two unwrapped captions: time or short fact, then source icon and label.
3. **Content:** title above summary.
4. **Footer:** for people only, name above role. Picture depends on medium.
5. **Next step:** for actions only, align at row bottom. Full-width Hairline, then lightbulb and `Next step`, then action text. Strike through completed actions.
6. **Toggle:** web item cards only, always last.
