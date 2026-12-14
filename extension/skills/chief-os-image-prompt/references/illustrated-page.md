# Illustrated Page

The calling skill supplies content and layout, assembles the prompts and generates one PNG. Start fresh; never reuse prompts or images.

## Per-Item Calls

Call `chief-os-image-prompt` once per item in order. Whitelist rendered fields, keep context non-rendering and exclude previously chosen objects and characters. Reserve ratio and layout for assembly.

Request one detailed, self-contained Everyday Doodle vignette on warm paper. Set handwritten headings and regular sans markers, labels and notes in warm-black at one size beside or below the art. Avoid stock metaphors: handshakes, currency symbols, trophies, bullseyes and rockets.

## Shared Page Blocks

Insert these blocks verbatim after the caller's **Page** block, substituting its values. Leave `{EXTRA_DECORATION}` and `{BAND_RULE}` empty when unused.

```
Separate regions with warm paper only. No frames, borders, separators or layout rules{EXTRA_DECORATION}. Keep illustration linework and object detail.

**Typography**

Use legible handwritten script for {SCRIPT_TEXT} and regular humanist or grotesque sans for {SANS_TEXT}. Two sizes: {LARGE_SIZE}; all vignette text, including headings, shares one smaller size. Only {ACCENT_TEXT} uses a warm clothing accent colour. All other text is warm-black.

**Space**

Leave even warm-paper gutters at least one display-label line wide between vignettes. {BAND_RULE}Keep art inside its vignette. Place text beside or below art with clear margins. Nothing overlaps.

**Text**

{OUTSIDE_TEXT} outside vignettes. Render only supplied fields verbatim, including names and dates. No extra titles, greetings, counts, placeholders or instructions.
```

## Assemble and Generate

End with the caller's **Composition** block. Insert only returned prompt text, verbatim and in order. Omit empty sections and labels. Send only the assembled prompt to the image generator.

The caller replaces its output file and verifies this run produced a non-empty PNG at that path. Report generation or save errors; never present an older file as new.
