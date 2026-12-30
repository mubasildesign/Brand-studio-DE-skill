# Implementation review
Inspect the project's framework, component library, styles, CMS fields and build commands. Extend existing conventions. In a visual site builder map tokens to variables, patterns to reusable components and repeating content to collections. Preserve existing editor controls, links and tracking hooks.

Choose structure by visitor intent. Use these as starting points.

| Page | Useful sequence |
|---|---|
| Definition or article | Direct answer → example → detail → related question |
| Service or product | Outcome → demonstration → proof → objection → action |
| Comparison | Decision criteria → matched evidence → tradeoffs → next step |
| Store or booking | Item or service → options → cost and terms → availability → checkout |
| Event | Who and why → date, time zone and location → agenda → registration |
| Portfolio | Selected work → role and constraints → process → result → contact |

Use a fluid container with deliberate gutters. Let breakpoints follow content collisions. Preserve meaningful reading order when grids collapse. Constrain long strings and media. Confine necessary horizontal scrolling to labeled regions such as wide data tables.

Use landmarks, descriptive links, a clear page heading, correctly nested subheadings, native controls and table headers. Associate labels and errors with fields. Preserve visible focus, keyboard access, dialog focus return and reduced-motion behavior. Give decorative images empty alternatives and meaningful images useful descriptions.

Reserve media dimensions, serve appropriately sized images and defer offscreen work. Keep the primary visual discoverable early. Load only used font weights. Check for layout shifts after fonts load. Keep private keys and privileged operations on the server.

### Conversion

Trace entry source → promise → proof → action → confirmation. Identify where the user hesitates or cannot proceed. Check message continuity, competing actions, unnecessary fields, error recovery and mobile reachability. Separate observed issues from hypotheses.

For an experiment define the audience, one meaningful change, primary event, denominator, guardrail and decision rule. Verify events once per intended action using permitted test data. Distinguish a click from a confirmed submission. Respect consent settings. Keep personal information out of event payloads.

### Search

For indexable pages map one primary intent to a canonical URL. Check title, description, heading, internal links, social preview, canonical, robots directives, sitemap inclusion and redirects for moved URLs. Preserve intentional exclusions for staging and private pages.

Use a concise answer near the relevant heading when appropriate. Include source dates and authorship where meaningful. Choose structured data that matches the visible entity and content. Validate syntax, required properties, identifiers and URLs. Omit invented reviews, ratings, prices and FAQs.

## Review prompts
Use project conventions for style questions. Only treat demonstrated defects as blockers.


Produce a structured report with four sections.

### 1. HTML Quality
- Semantic element usage: are the right elements used for the right job?
- Brevity: any unnecessary attributes, redundant markup, XHTML habits?
- Accessibility: alt text, label associations, button elements, `aria-expanded` on accordions, form validation attributes?
- Language and encoding: `lang` on `<html>`, `<meta charset=utf-8>`?
- Performance: script loading order, render-blocking resources?

### 2. CSS Quality
- Semicolons on all declarations?
- Box model: global `border-box` or inconsistent local overrides?
- Flow: unnecessary `position: absolute` or `display: block` overrides?
- Selector depth: selectors longer than 3 structural combinators?
- Specificity: `!important` or `id` selectors in stylesheets?
- Overrides: rules that only exist to undo other rules?
- Brevity: shorthand opportunities missed?
- Units: `px` where `rem` or unitless is appropriate? `ms` instead of `s`?
- Animations: non-`opacity`/non-`transform` properties being animated? Missing `prefers-reduced-motion`?
- Vendor prefixes: obsolete or ordered wrongly?
- Colors: non-hex opaque colors?

### 3. JavaScript Quality
- Statelessness: functions that mutate external state unnecessarily?
- Native APIs: third-party utilities that replicate native methods?
- Loops: `for`/`while` loops where array methods would be cleaner?
- Variables: `var` usage? `let` where `const` would work?
- Arguments: `arguments` object usage?
- Apply: `.apply()` instead of spread?
- Arrow functions vs bind: `.bind(this)` where an arrow function works?
- Composition: deeply nested function calls?
- Object iteration: `for...in` without `hasOwnProperty`?
- Readability: clever tricks that obscure intent?
- Dependencies: large library pulled in for one or two methods?
