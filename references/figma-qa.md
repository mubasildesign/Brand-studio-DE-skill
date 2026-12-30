# Three-way audit
Compare the intended guide, design frame and implementation wherever available. Match viewport, content, theme, font loading and interactive state first. Inspect computed values and component variants alongside rendered screenshots.

| Observation | Where to investigate |
|---|---|
| Frame matches guide, page differs | Component mapping, cascade, missing assets |
| Page matches guide, frame differs | Stale styles, detached instances, wrong variant |
| Frame and page agree but differ from guide | Approved exception or outdated documentation |
| Only a screenshot is available | Visible differences, with measurements marked approximate |

Report location, expected value and source, observed value, impact, correction and retest. Identify unavailable comparisons. Avoid changing a working implementation to match an obsolete mockup.

## Capture matrix

1. Record file, frame, branch/version, viewport, zoom, theme and content. Match rendering with the intended assets loaded. Capture identical states before comparing.
2. Inspect bound variables and aliases, component set, variant properties, constraints, fill/hug behavior and nested padding. Compare actual computed CSS values after inheritance. Resolve root font size before comparing rem units.
3. Overlay images at equal scale. If every edge shifts, inspect the container first. If text alone shifts, verify the font file, line metrics and wrapping. If only one instance shifts, inspect detached overrides.
4. Resize between supplied frames. Exercise default, hover, focus, disabled, error and long-content states. Treat omitted mockup states as design questions.
5. Report each difference as frame/node → selector → expected token → rendered value → affected behavior → owner and retest. Group duplicates at the shared component.
