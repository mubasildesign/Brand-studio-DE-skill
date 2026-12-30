# Design engineering field guide

## Intake to visual direction

Read the target guide, source assets, active templates and existing UI. Identify the reader, primary decision and strongest evidence. Write one sentence explaining what should be visible before scrolling. For a redesign preserve working navigation, deep links and tracking contracts. For a new campaign derive its visual device from the offer or a phrase the brand actually uses.

1. Pick a structural reference for rhythm, another for interaction if necessary. Record which trait transfers. Keep other brands out of the work.
2. Choose a dominant element. Sketch wide and narrow compositions in grayscale. Confirm the brand, promise and action remain legible with media absent.
3. Build a representative hero, one dense content module and one interactive state before rolling out the system. Inspect at actual size. If every region competes, remove framing, lower contrast of supporting furniture or simplify repeated labels.
4. If a page is a playful experience, make the visitor's first input reveal value. Provide a direct, accessible route to the same content. Preserve a clear exit and repeat path.

## Role map

| Decision | Source to inspect | Verification |
|---|---|---|
| Page and raised surfaces | Theme tokens and approved frames | Test nested panels and overlays |
| Primary text, muted text, link | Actual foreground over composited background | Test all states including disabled and selected |
| Display and reading type | Font files and CSS declarations | Verify weights, script coverage, line breaks and fallback |
| Rhythm and container | Existing shell and guides | Overlay outer edges, align headings and media |
| Shape and elevation | Component examples | Repeat radii, strokes and depth only where they carry meaning |
| Identity marks | Supplied original asset | Verify clear space, intrinsic ratio and background variant |

Create primitive values once. Bind semantic roles, then component tokens. Document whether a change affects one instance, one component or the theme. Avoid assigning the accent to every action or inventing palette values for status. Add text or shapes wherever color carries meaning.

## Grid mechanics

Let V be viewport width, G the minimum gutter, M the maximum content width, C the column count and D the gap. Content width is min(M, V − 2G). One column is (content width − (C − 1)D) / C. A span of N columns is N times that width plus (N − 1)D. Reserve space for scrollbars and browser zoom. Recompute at narrow sizes rather than shrinking a desktop screenshot.

A 12-column starting grid can become 8 and then 4 when the content needs it. Choose breakpoints by testing the actual wordmark, longest navigation label and CTA together. Split text and UI demo 5/7 when the visual needs room. Give a short editorial headline a wider span when the offer itself is the visual. For a full-bleed image, align foreground text to the inner grid and mark a safe crop zone on mobile.

## Type and spacing

Choose a readable measure by language and content density. Use real headlines to test wrapping. Check punctuation, descenders, accents and the longest unbroken token. Leave room for increased text spacing and translated strings. Prefer intrinsic height over clipping. Use fluid type only inside the documented scale. Keep labels closer to their own fields than to the preceding controls.

Separate sections by changes in purpose. Use larger gaps across groups than within groups. Reuse named spacing roles for section, stack, inline and control. Align repeated baselines optically when icons have uneven view boxes. Validate both short and long content instances.

## Recipes

| Intent | Entry | Demonstration | Resolution |
|---|---|---|---|
| Product launch | Specific change and who benefits | Actual workflow or clearly marked concept | Try it or request access |
| Service | Desired outcome | Typical engagement with concrete deliverables | Brief or inquiry |
| Comparison | Decision and constraints | Equivalent criteria and limitations | Choose by fit |
| Category definition | Direct answer | Worked example and misconceptions | Further reading |
| Event | Topic, date and zone | Agenda and speaker evidence | Registration with confirmation |
| Store | Item, price and variant | Use, availability, shipping and returns | Checkout |
| Portfolio | Work sample and responsibility | Choices, iterations and evidence | Relevant contact |

Pick modules that answer the next unanswered question. A sparse teaser can stop after a single action. Keep every section earning its space.

## Implementation pass

Start with meaningful HTML and source order. Separate data from rendering for repeated items. Preserve native buttons, links, table relationships and form submission semantics. Reserve media dimensions. Test first paint before adding transitions. Compare against a screenshot reference by matching viewport, content, font load and state. Use the [component contracts](components.md), [interaction guide](interaction.md) and [browser review](browser-qa.md) for detailed checks.
