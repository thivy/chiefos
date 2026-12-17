---
name: chief-os-illustrated-page
description: "Compose one image prompt for a page of related illustrations, such as a sequence of scenes, a task grid or a meeting recap. Arrange groups, headings and captions in reading order."
---

# ChiefOS Illustrated Page

Compose a single page prompt, not an image. Use one style from `chief-os-image-prompt` throughout, defaulting to Everyday Doodle. If the style is unknown, list the available styles and stop. All lettering follows the PowerPoint Design System (`chief-os-powerpoint/references/design-system.md`, Typography and Text Ink Ramp), regardless of illustration style.

## Plan the page

Preserve groups and order. Follow the supplied layout, otherwise read left to right, then top to bottom. Separate page headings, item text and non-rendering context.

- **With text:** use only approved fields. If the style forbids lettering, keep the artwork text-free and place the exact fields in adjacent page captions.
- **Without text:** use an empty whitelist. Omit headings, captions, annotations and imitation writing. If text is mandatory, report the conflict and stop.

## Compose each item

Use one fresh `chief-os-image-prompt` call per item, in order. If a calling skill supplies those prompts for this page, use them verbatim without calling again. With no items, make no illustration calls.

For each call, pass the style, context, exclusions and the specific action, change or relationship. Vary the focal detail while keeping recurring subjects recognisable. Scope the request to the illustration, not the page.

Keep page headings and captions separate from artwork. Pass an empty artwork whitelist unless the user approves in-art annotations and the style permits them. In that case, supply the exact labels, their features and the page type rules in place of style-specific lettering.

## Shared page block

Insert after **Page**. Include the typography block below only for pages with text.

```
Make one continuous composition. Match the palette, background, lighting and level of detail across illustrations. Give peer items equal visual weight. Separate groups with more space than items. Keep gutters clear, without panel borders or dividers.
```

### Typography

Include only the roles in use. These are reference sizes in points; scale the hierarchy uniformly for the image, not per item.

```
Render each approved field verbatim, once per occurrence. Text exclusions inside an illustration apply only to that artwork, not its page captions. Keep captions beside or below their own illustrations, clear of the art. Use sentence case for new wording; preserve supplied case. Never print instructions.

Use only installed fonts: Segoe Serif Display (fallback Georgia) for serif; Segoe UI Variable Display (fallback Segoe UI, then Arial) for sans. Default to regular sans, #1A1A1A, zero tracking and single spacing. No handwriting, decorative lettering, bold, all-caps styling or pure black text.

- Page title, meeting line or date-only heading: 36 pt serif (44 pt for a hero title), -1 pt tracking. Mix regular and italic, italicising the contrast or takeaway without changing the words.
- Section labels: 15 pt serif italic.
- Item headings: 14 pt sans.
- Display labels and short captions: 12 pt sans.
- Summary notes: 12 pt sans, #3F3F3F, 1.15 line spacing.
- Markers: 11 pt sans, #6B6B6B. Diagram labels and legends: 10 pt sans, #6B6B6B.

Keep the same type for each role across the page. Leave clear, light space behind the text for contrast, even with dark artwork.
```

## Assemble and check

1. **Page:** describe the selected style, layout and reading order. Add the shared block and section rules. Omit empty sections and their labels.
2. **Composition:** insert page text and fresh item prompts verbatim in order. Check count, grouping, wording, placeholders and consistent type roles. Report overflow rather than shrinking text or dropping items.
3. **Output:** for a direct request, show one combined Markdown prompt with the style and settings. Follow `chief-os-design`: Voice. Never generate images or write files. For a calling skill, return the prompt internally with the selected style and total item call count, never in chat. The caller sends only the assembled prompt to the generator and verifies a new, non-empty PNG at its output path. Report failures; never reuse an older image.
