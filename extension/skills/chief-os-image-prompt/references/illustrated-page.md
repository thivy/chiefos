# Illustrated Page

Illustrated Page is a layout, not a style. Use the requested [illustration style](../SKILL.md#style) or the skill default throughout. All lettering follows the PowerPoint Design System (`chief-os-powerpoint/references/design-system.md`, Typography and Text Ink Ramp), regardless of illustration style.

## Plan the page

Preserve groups and order. Follow the supplied layout, otherwise read left to right, then top to bottom. Separate page headings, item text and non-rendering context.

- **With text:** use only approved fields. If the style forbids lettering, keep the artwork text-free and place the exact fields in adjacent page captions.
- **Without text:** use an empty whitelist. Omit headings, captions, annotations and imitation writing. If text is mandatory, report the conflict and stop.

## Compose each item

The caller requests one self-contained illustration per `chief-os-image-prompt` call, in order. Pass the style, context, item whitelist and exclusions. Scope each prompt to its illustration, not the whole page.

Show the specific action, change or relationship. Vary the focal detail across items without changing the identity of recurring subjects. Avoid interchangeable symbols.

When composing each prompt, replace style-specific lettering directions (including handwritten notes and block lettering) with the page type rules. Keep any approved annotation tied to its feature. For text-free artwork, omit lettering and label leaders; pass any approved captions separately as page text.

## Shared page block

Insert after **Page**. Include the typography block below only for pages with text.

```
Make one continuous composition. Match the palette, background, lighting and level of detail across illustrations. Give peer items equal visual weight. Separate groups with more space than items. Keep gutters clear, without panel borders or dividers.
```

### Typography

Include only the roles in use. These are reference sizes in points; scale the hierarchy uniformly for the image, not per item.

```
Render each approved field verbatim, once per occurrence. Keep captions beside or below their own illustrations, clear of the art. Use sentence case for new wording; preserve supplied case. Never print instructions.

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
3. **Output:** for direct requests, return one combined prompt without generating an image. A calling skill sends only the assembled prompt to the generator and verifies a new, non-empty PNG at its output path. Report failures; never reuse an older image.
