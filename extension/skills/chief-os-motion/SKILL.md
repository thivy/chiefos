---
name: chief-os-motion
description: "One ChiefOS motion style for web interfaces and PowerPoint decks: timing tokens, easing, a small effect set, and reduced-motion rules."
---

# ChiefOS Motion

## Resolve the Medium

Read only [web.md](references/web.md) for interfaces or [powerpoint.md](references/powerpoint.md) for decks. For both, read both and share tokens.

## Invariants

- Animate only to orient, show relationships or sequence, give feedback or direct attention. Remove decoration.
- Quieter with repetition; per-screen transitions are subtlest.
- Never animate fixed chrome (title, footer, page number, navigation). Persistent elements change by continuity, never exit and re-enter.
- Share effects, tokens and easing. Time each screen as one movement with one finish.
- Move, scale and fade without forcing layout.

## Vocabulary

- **Use:** the four effects and easing roles below, crossfade and peer stagger (`stagger-step`).
- **Limited:** delay only for stagger; hover/press feedback; scroll reveal once per element; one page/view transition per product; skeleton static or one fade; spinner only for viewer-initiated waits (may loop linearly; static under reduced motion); drag as needed for interaction; one pulse on one essential element.
- **Never:** slide in, scale in (except inside continuity), pop, bounce, spring, overshoot, direction-aware transitions, loops, marquee, shimmer, idle animation, typewriter, text morph, number tickers (a number fades in), parallax, scroll-driven animation, character motion.

## Tokens

- `motion-fast` 200 ms: text lines, small shapes, exits.
- `motion-base` 350 ms: groups, images, charts, cards, panels.
- `motion-slow` 500 ms: section dividers, continuity.
- `stagger-step` 100 ms between peers; `stagger-max` 5 items (longer sets animate as one group).
- `budget` 1.5 s from screen/slide start to completion.
- `transition` 400 ms between screens or slides.

### Easing roles

Ease-out for entrances, viewer feedback and exits (`motion-fast`); ease-in-out for on-screen movement A to B. Never linear (except spinners), ease-in, bounce or auto-reverse. See medium reference for curves.

## The Four Effects

Only **Fade** (entrance, exit, transition), **Float in** (shortest possible rise with fade for supporting groups), **Reveal** (wipe, clip or line drawing from reading start for lines, axes, bars or timelines), **Continuity** (morph or shared-element transition across states).

## Build Rules by Role

Build in reading order. Simplify screens with more than six animated groups.

- Primary image, chart, table or diagram: with transition; fade at `motion-base` only if it must follow. Charts appear whole unless series order is the argument. Tables: no animation; emphasise with colour.
- Body points: stagger fades at `motion-fast`. Animate text by paragraph, never letter or word.
- Supporting callout, metric row or sidebar: float in at `motion-base` after primary content.
- Peer cards, steps or pillars: stagger fades by `stagger-step` up to `stagger-max`.
- At `motion-base`: reveal lines, axes, connectors or timelines; fade large numbers with labels.
- Optional emphasis: pulse once after build.

## Reduced Motion

Honour reduced motion per medium reference. With motion off, preserve all meaning in a complete, correct static state. No loops (except spinner above), auto-reversing, flashing (never more than three flashes per second) or timer-only starts.

## Workflow

1. Before coding or making slides, plan each screen/slide transition and build (effect, token, trigger).
2. Apply named tokens, never scattered literals.
3. Check code or animation list, not stills, against both shared and medium rules.
4. Report effects, tokens, trigger mode and how to disable motion. If tools can't write animations, disclose and supply the plan; never fake motion.
