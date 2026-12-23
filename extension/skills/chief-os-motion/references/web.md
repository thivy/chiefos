# Motion for the Web

## Web tokens

Subdue repetition. Keep titles, navigation, footers and page numbers static. Use Continuity for persistent elements. Never force layout. Build in reading order; finish together. Simplify above six groups. Use only named tokens:

- `motion-fast` 200ms: fade whole paragraphs, small shapes and exits.
- `motion-base` 350ms: fade groups, cards, panels and numbers with labels. Float In supporting groups after primary content (minimal rise with fade). Reveal lines, connectors, axes, bars and timelines from reading start.
- `motion-slow` 500ms: section dividers and Continuity.
- `transition` 400ms: subtle two-way Fade. Primary visuals arrive with it or fade afterwards at base. Charts whole unless series order matters. Tables static; emphasise with colour.
- `stagger-step` 100ms: peer and paragraph fades. Beyond `stagger-max` (5), fade as one. No other delays.
- `budget` 1.5s from screen start.

Ease-out for entrances, feedback and exits; ease-in-out between states. Allow crossfades, drag and one essential pulse after build. No unlisted effects, slide-ins, springs, bounce, overshoot, auto-reverse, text morphs, tickers, parallax, idle or character animation.
No timer-only starts, loops or linear easing except user-initiated wait spinners (static under reduce).

```css
:root {
  --motion-fast:200ms; --motion-base:350ms;
  --motion-slow:500ms; --motion-transition:400ms;
  --motion-press:120ms; --stagger-step:100ms;
  --ease-out:cubic-bezier(.23, 1, .32, 1);
  --ease-in-out:cubic-bezier(.77, 0, .175, 1);
  --float-distance:8px;
}
```

Animate only opacity, transform and clip-path. Float from --float-distance (≤12px). Reveal: logical inset 100% to zero. Continuity: shared view-transition-name or bounds transform, else Fade.

- Fade routes. Scroll reveal once per element. Skeleton static or fade once.
- Menus/popovers fade and scale from ≥0.96 around trigger.
- Press token: scale(0.97) on press; hover colour/opacity under `(hover:hover)`. Provide other cues.
- Reverse via transitions. Delay = index × stagger-step. Temporary will-change. Numbers: tabular-nums.

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,*::before,*::after {
    animation-duration:0.01ms!important;
    animation-iteration-count:1!important;
    animation-delay:0s!important;
    transition-duration:0.01ms!important;
    scroll-behavior:auto!important;
  }
}
```

Monitor matchMedia (one React hook). Only anti-flash Fade ≤150ms. Test reduced/off. Never move or hide focus.
