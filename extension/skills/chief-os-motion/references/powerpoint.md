# Motion for PowerPoint

Plan [motion](../SKILL.md) with slides before rendering. Use shared [tokens](../SKILL.md#tokens) in seconds; `budget` starts when the transition ends.

## Easing and effects

PowerPoint lacks curves. Set smooth start/end explicitly on every animation: off/on (ease-out) for entrances and `motion-fast` exits; on/on for movement A to B. Never linear, bounce end or auto-reverse.

Fade for entrances and transitions; Float In Up (shortest travel); Reveal via Wipe entrance from reading start; Continuity via Morph below; optional emphasis via one Pulse.

## Slide Transitions

- Fade at `transition` throughout, including title; `motion-slow` on section dividers.
- Substitute Morph at `motion-slow` only for objects changing position, size or emphasis across consecutive slides. Assign identical `!!` names on both slides in the Selection Pane.
- Same transition both directions. No others or sounds.

## Build Rules for Slides

Apply shared rules by layout:

- Transition only: title, footer, page number, tables, appendix slides, full-page images and quotes. Never animate behind another element.
- Primary statement, whole chart or image arrives with transition. Generated images may instead fade at `motion-base` after title.
- Peer metrics, steps, gallery images, stages or next steps fade with `stagger-step`. Wipe connectors and axes; float in interpretation and supporting text afterwards.

## Timing and Triggers

Choose and report one deck-wide mode:

- **Automatic** (default): first build After Previous immediately after transition, then After Previous or With Previous. No click to finish.
- **Presenter-paced** (only on request): On Click per group, never per element. Stagger within groups With Previous or After Previous.

Match Animation Pane order to accessibility reading order. Finish all items within `budget`. Over 20 slides: transitions and primary build only, no supporting builds.

## Reduced Motion

Follow shared [reduced-motion rules](../SKILL.md#reduced-motion). Tell users how to disable motion for presenters or audiences: Slide Show → Set Up Slide Show → Show without animation.

## Never in PowerPoint

Bounce, spin, grow and turn, swivel, boomerang, pop, spring, zoom, dissolve, checkerboard, random bars, by-letter effects, loops, sound, motion paths.

## Authoring and Checking

Write transitions and animations into the `.pptx`. If unsupported, disclose and deliver static deck plus per-slide plan. Never simulate motion with duplicate slides. Verify each slide's animation list (effect, duration, delay, trigger, easing) against these rules, consistent transition family, matching Morph names and `budget`.
