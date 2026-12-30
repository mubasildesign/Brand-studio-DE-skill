---
name: studio-lp-design
description: "Build or redesign a responsive branded landing page, home page or campaign."
---

# Lp Design

Resolve the target project with [brand intake](../../references/brand-system.md) before making identity or copy decisions. Apply [copy permissions](../../references/messaging-and-copy.md) first. Under a copy lock, omit any suggested labels, proof or actions absent from the approved text.

Identify the page intent and its decisive action. Choose the page recipe, resolve grid and tokens, and storyboard the first viewport and phone crop. Build a vertical slice from hero to successful action before repeating sections.

Use real content and one art direction across sections. For conceptual work tie the interaction to a visitor decision. Inspect a rendered phone and desktop view, complete the action, fix defects and rerun. Keep any external launch separate.

## Working references
- [design](../../references/design.md)
- [components](../../references/components.md)
- [interaction](../../references/interaction.md)
- [frontend-guidelines](../../references/frontend-guidelines.md)
- [CHECKLIST](../../CHECKLIST.md)

## Build sequence

### 1. Decide what belongs on screen

Write down the visitor's starting question, the single most persuasive piece of evidence and the lowest-friction next action. Audit the actual destination. Avoid a booked-call promise when the only available action opens email. For a launch without a date, express what visitors can do today.

Choose a primary composition deliberately.

| Material available | Composition | Failure to catch |
|---|---|---|
| Working product | Demonstration led by a real task | Tiny UI where the key action cannot be read |
| Distinct identity or campaign phrase | Type-led poster with one strong gesture | Gimmick covering the promise |
| Visual product or place | Art-directed image with legible caption | Mobile crop losing subject |
| Evidence-rich comparison | Clear decision followed by aligned criteria | Cherry-picked features or incompatible units |
| Complex service | Worked example and handoff | Vague process icons replacing the actual work |

### 2. Define the first screen and transition

Map the critical edges of the logo, headline, CTA and visual on the wide grid. Establish what moves, resizes, stacks or stays anchored on the phone grid. Ensure essential content remains reachable on short landscape devices. Make the next action discoverable at rest. Avoid implying scroll when the experience is a single screen.

### 3. Build content contracts

For each repeated block name its required and optional fields. Define fallback when media, evidence or destination is missing. Make data order match assistive reading order. Check the same block with zero, one and many records. Use [layout primitives](../../assets/layout.css) only after resolving the custom properties in the project.

### 4. Implement and inspect

- Locate the route, shell, existing primitives, style entry, forms and event contracts. For a static handoff include assets at portable relative paths.
- Build landmarks and native interactions first. Add layout and real type. Inspect the first render with the intended assets before introducing decorative effects.
- For CMS pages, preserve slot mapping and bindings. Record changes to slugs, redirects and collections. Test empty optional fields in a local fixture.
- For media-heavy heroes, compare the reserved box with the final paint. Avoid preloading competing images. Test low bandwidth and paused playback. Keep the subject legible with a still frame.
- For conversion paths, distinguish validation, waiting, rejection, retry and confirmed completion. Provide an alternate path if an external application is unavailable.

### 5. Deliver evidence

Run [frontend review](../studio-frontend-review/SKILL.md) and [browser QA](../studio-qa/SKILL.md) at the relevant scope. Include a desktop and mobile preview where possible. State the actual tested path, important assumptions, known failures and what remains before deployment. Include [conversion review](../studio-cro/SKILL.md) when performance is part of the brief.
