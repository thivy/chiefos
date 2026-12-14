# Motion for the Web

Apply [motion style](../SKILL.md) in CSS and JavaScript via named custom properties, never scattered literals.

## Tokens

```css
:root {
  --motion-fast: 200ms;
  --motion-base: 350ms;
  --motion-slow: 500ms;
  --motion-transition: 400ms;
  --motion-press: 120ms;
  --stagger-step: 100ms;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --float-distance: 8px;
}
```

Web-only `--motion-press` speeds hover and press feedback only.

## Effects

- **Fade:** `opacity` 0 to 1, `--ease-out`, `--motion-fast` for text, `--motion-base` for groups.
- **Float in:** `opacity` and `translateY(var(--float-distance))` to 0, `--ease-out`, `--motion-base`. Never more than 12px.
- **Reveal:** `clip-path: inset(0 100% 0 0)` to `inset(0)` (or the logical-direction equivalent), `--ease-out`, `--motion-base`.
- **Continuity:** View Transitions API with shared `view-transition-name` or `transform` from old box to new, `--ease-in-out`, `--motion-slow`. Fall back to Fade.

## Rules

- Animate `transform`, `opacity` and `clip-path` only; never `width`, `height`, `top`, `left`, `margin` or `padding`.
- Popovers and menus: fade and scale from ≥0.96 with trigger as `transform-origin`.
- Press: `transform: scale(0.97)` at `--motion-press`. Hover: colour or opacity only under `@media (hover: hover)`. Neither as sole signal.
- Reversible state: CSS transitions, not keyframes. Follow shared exit role.
- Stagger with `animation-delay: calc(var(--i) * var(--stagger-step))` for at most five items.
- All routes: Fade at `--motion-transition` both ways. Scroll reveal once per element. No scrubbing or parallax.
- `will-change` only just before animation. Changing numbers: `tabular-nums`, no ticker. Skeletons: static or one Fade.

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    animation-delay: 0s !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Under `reduce`, drop float, reveal, scale and continuity; Fade ≤150ms only to avoid a hard flash. JS animations: read `matchMedia("(prefers-reduced-motion: reduce)")` and listen for changes (one React hook).

## Check

Verify tokenised durations, delays and curves; only allowed properties animate; no Never terms. Test with reduced motion and CSS animation off. Animation must never hide or move focus.
