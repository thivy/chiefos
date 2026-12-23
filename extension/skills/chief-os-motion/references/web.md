# Motion for the Web

Use [shared](../SKILL.md) CSS/JS tokens.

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
