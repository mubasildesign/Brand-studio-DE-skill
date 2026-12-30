# Brand Studio · Design × Engineering

By [Mubasil](https://mubasil.me) · [MIT License](LICENSE)

One entry point and 75 specialist modules. Start with [SKILL.md](SKILL.md) or browse the [catalog](catalog/skills.json). Every module has its own SKILL.md. Preserve the folder tree so references remain portable.

## Install

Place this directory as brand-studio inside your host's skills folder, for example ~/.codex/skills/brand-studio. Back up an existing version first. Open a fresh session. Use the root name for reliable routing even in hosts that skip nested discovery.

- “Use $brand-studio with brand.md to build an interactive product launch, then run responsive QA.”
- “Use $brand-studio → figma-qa with design.md, this frame and the staging capture.”
- “Use $brand-studio → collateral-design to make an editable deck and a public one-pager. Keep all quotes verbatim.”

## Inputs and tools

Both [brand](templates/brand.md) and [design](templates/design.md) starters are optional. Use your own project files and licensed assets. No private brand files, credentials or connectors are required. See [browser QA](references/browser-qa.md) and [deck QA](references/pptx-production.md) for optional tools. Run python3 scripts/check.py to check package integrity. Run npm install in a local copy only if you need the Node helpers.

## License

Brand Studio is open source under the [MIT License](LICENSE).

Keep the license and applicable third-party notices with redistributed copies. Client assets, fonts and project materials supplied separately retain their own terms.

## Repository map

| Directory | Contents |
|---|---|
| skills/ | Namespaced modules linked from the root |
| references/ | Design decisions, component contracts, browser workflow, Figma comparisons, four release gates and production guides |
| context/ | Editorial, positioning, search and publication rules |
| templates/ | Project, brand, design, experiment, brief and audit starters |
| assets/ | [Asset register and layout starter](assets/README.md) |
| scripts/ | Local web QA, deck generation, file checks and integrity checks |
| tests/ | Synthetic PowerPoint test |
| catalog/ | Machine-readable inventory of names, paths, groups and descriptions |

Keep dependencies outside the global installation when possible. Copy the repository into a development workspace for testing. Run node tests/deck.cjs after installing the optional helpers. Use the host's browser or presentation tools if dependencies are unavailable.
