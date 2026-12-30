# Pptx Production

Use scripts/deck.cjs with an explicit project theme. The optional helper needs pptxgenjs. Supply heading and body families, six-digit hex ink and paper, and original logo dimensions if used. Its logo method derives height and tags the picture for QA. Inspect both theme slots and local text overrides.

Run python3 scripts/qa_check.py deck.pptx theme.json. Check explicit fonts and tagged picture geometry. Treat untagged assets and substituted glyphs as manual checks. Render all slides and inspect actual font substitution, overflow, overlap, crops, image resolution, reading order and source notes.

For font embedding confirm licensing and use the authoring application’s native font embedding option on a copy. Run python3 scripts/embed_fonts.py deck.pptx to verify packaged font relationships and parts. The verifier avoids treating renamed raw font files as valid Office font data. Verify on a clean machine.

## Build example

From the package root with dependencies available, import the helper in a local build script. Pass a project-specific theme object derived from the brand guides. The example test uses synthetic values. Replace them with approved project inputs.

```js
const { newDeck } = require('./scripts/deck.cjs')
async function build(theme, source, output) {
  const { deck, slide, text, logo } = newDeck(theme)
  const first = slide()
  text(first, source.title, {x:0.8, y:1.4, w:10, h:1.4}, true)
  text(first, source.summary, {x:0.8, y:3.2, w:8, h:1.6})
  if (source.mark) logo(first, source.mark)
  await deck.writeFile({fileName:output})
}
```

The mark accepts path, width and height in intrinsic units, then x, y and w in slide inches. Set logoRatio in the JSON theme to intrinsic width divided by height. Set requireLogo to true only if a mark is required. The optional forbidden array contains exact phrases to flag, and fallbacks lists approved typefaces.

Run [the deck test](../tests/deck.cjs) using Node to generate a one-slide fixture and exercise the clean, wrong-font, wrong-ratio and restricted-phrase paths. A script pass covers only the reported properties. Rasterized text, theme inheritance and cropped marks require visual inspection.
