---
name: chief-os-motion
description: "ChiefOS motion and reduced motion for web interfaces and PowerPoint decks."
---

# ChiefOS Motion

Use [PowerPoint](references/powerpoint.md) for decks and [web](references/web.md) with the web tokens below for interfaces. Keep their timings and effects separate.

Plan transitions and builds before authoring. Animate only for orientation, relationships, sequence, feedback or emphasis.

## Web tokens

Subdue repetition. Keep titles, navigation, footers and page numbers static. Use Continuity for persistent elements. Never force layout. Build in reading order; finish together. Simplify above six groups. Use only named tokens:

- `motion-fast` 200ms: fade whole paragraphs, small shapes and exits.
- `motion-base` 350ms: fade groups, cards, panels and numbers with labels. Float In supporting groups after primary content (minimal rise with fade). Reveal lines, connectors, axes, bars and timelines from reading start.
- `motion-slow` 500ms: section dividers and Continuity.
- `transition` 400ms: subtle two-way Fade. Primary visuals arrive with it or fade afterwards at base. Charts whole unless series order matters. Tables static; emphasise with colour.
- `stagger-step` 100ms: peer and paragraph fades. Beyond `stagger-max` (5), fade as one. No other delays.
- `budget` 1.5s from screen start.

Ease-out for entrances, feedback and exits; ease-in-out between states. Allow crossfades, drag and one essential pulse after build. No unlisted effects, slide-ins, springs, bounce, overshoot, auto-reverse, text morphs, tickers, parallax, idle or character animation.

## Reduced Motion

Preserve meaning without motion. No flashing (max 3/s). Web only: no timer-only starts, loops or linear easing except user-initiated wait spinners (static under reduce).

## Workflow

Verify code or animation lists, not stills. Report effects, timings, triggers and how to disable motion. If unsupported, disclose and supply the plan; never simulate.
