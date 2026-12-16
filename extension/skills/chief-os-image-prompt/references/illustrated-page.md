# Illustrated Page

Illustrated Page is a layout, not a style. Use the requested [illustration style](../SKILL.md#style) or the skill default throughout.

## Plan the page

Preserve groups and order. Follow the supplied layout, otherwise read left to right, then top to bottom. Separate page headings, item text and non-rendering context.

- **With text:** use only approved fields. If the style forbids lettering, keep the artwork text-free and place the exact fields in adjacent page captions.
- **Without text:** use an empty whitelist. Omit headings, captions, annotations and imitation writing. If text is mandatory, report the conflict and stop.

## Compose each item

The caller requests one self-contained illustration per `chief-os-image-prompt` call, in order. Pass the style, context, item whitelist and exclusions. Scope each prompt to its illustration, not the whole page.

Show the specific action, change or relationship. Vary the focal detail across items without changing the identity of recurring subjects. Avoid interchangeable symbols.

Keep captions outside the artwork when the style cannot render them. For a text-free page, pass an empty whitelist and omit all headings, captions and annotations. If required text conflicts with that request, report the conflict rather than dropping content.

## Shared page block

Insert after **Page**. Omit the second paragraph for pages without text.

```
Make one continuous composition. Match the palette, background, lighting and level of detail across illustrations. Give peer items equal visual weight. Separate groups with more space than items. Keep gutters clear, without panel borders or dividers.

Render each approved field verbatim, once per occurrence. Keep captions beside or below their own illustrations, clear of the art. Use consistent, high-contrast type. Reserve larger sizes for page and section headings. Never print instructions.
```

## Assemble and check

1. **Page:** describe the selected style, layout and reading order. Add the shared block and section rules. Omit empty sections and their labels.
2. **Composition:** insert page text and fresh item prompts verbatim in order. Check count, grouping, wording and placeholders. Report overflow rather than shrinking text or dropping items.
3. **Output:** for direct requests, return one combined prompt without generating an image. A calling skill sends only the assembled prompt to the generator and verifies a new, non-empty PNG at its output path. Report failures; never reuse an older image.
