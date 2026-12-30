# Browser Qa

Run node scripts/qa.cjs path/to/page.html fresh-output-dir with Playwright and Chromium available. Set BROWSER_CHANNEL=chrome for an installed Chrome. Use only trusted local builds with test integrations. The runner blocks external requests and never clicks controls. Serve bundled imports locally or use approved host browser tools for integrated testing.

Read the JSON and inspect each screenshot. Recheck adjacent breakpoint widths, long copy, keyboard navigation, reduced motion and focus return. Test CTA through confirmation on a fixture. Inspect slow assets and failed requests. Record real browser and device gaps. Automated checks cannot confirm accessibility, fidelity, analytics delivery or production readiness.

## Manual integrated pass

| Pass | Evidence to capture | When to investigate |
|---|---|---|
| Navigation | Requested and final URL, status, locale, campaign parameters | Redirect to unintended page, stale environment, removed query |
| Console and network | First-party failures grouped by origin and affected task | Broken assets, uncaught errors, repeated requests |
| Responsive | Wide and narrow screenshots of identical state | Page width exceeds viewport, text overlaps, sticky obstruction |
| Accessibility | Keyboard path through each control and return | Missing name, focus trap, inaccessible dialog exit, motion dependence |
| Form | Empty, malformed, valid synthetic, pending, failure, retry | Unclear errors, silent failure, lost data, duplicate success |
| Events | Expected name, trigger, count and consent state | Early conversion, duplicate event, personal data |
| Search | Rendered title, headings, canonical, directives, preview and entity data | Conflicting page identity or private indexing |
| Performance | Loading trace, interaction trace, shifting element | Late font swap, unreserved media, long main-thread work |

### Reproducible issue format

State environment and route, device width, setup, smallest trigger sequence, expected result, observed result, user impact, screenshot or trace, source location, proposed correction and the assertion that should pass afterward. Keep credentials and personal data out of reports.

### Responsive test order

Begin at the reference size with final fonts. Shrink until a real break occurs. Record the last good and first broken width. Inspect the containing block and intrinsic minimum widths. Correct the smallest responsible layout constraint and retest both widths. Repeat with zoom, a long translated string and landscape. Intentional horizontal scrolling belongs to a labelled element, never the whole document.

### Regression handoff

For each critical path supply Given, When and Then steps, seed fixture, reset command, assertions and expected variants. Capture failure screenshots only with test data. For paid or irreversible actions stop at a simulated boundary unless the user explicitly authorized the live operation.
