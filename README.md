# Riemann Proof Atlas

**English** · [简体中文](README.zh-CN.md)

How do you find your way through 17 million lines of Lean? The atlas follows the proof of the Riemann hypothesis in six chapters and 23 steps, from prime powers through automorphic periods and Galois cohomology to the critical line. Pick a step to see which earlier results it needs, then follow those dependencies back to Robin Zhang’s notes, the original papers, and the Lean source.

[Open the atlas](https://longbinlai.github.io/riemann-atlas/?lang=en&view=overview) · [Explore a step where three inputs meet](https://longbinlai.github.io/riemann-atlas/?lang=en&step=cancel) · [Lean community verification statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

## Reading the map

- Click a step to select it. **Follow the proof** shows its immediate inputs and the steps that use its result. Double-click the step to open its theorem and source map. With a keyboard, use Space to select and Enter to open.
- Click a node to follow a reference. Click an edge to inspect the connection, which may point to a page in the notes, a paper, or a line of Lean. You can toggle separate layers for notes, publications, Lean declarations, and file imports.
- Use the back control to retrace the path you actually took, including detours through several dependencies. **Map start** returns to step one in the full overview. A link opened directly into the evidence also leads back to its proof step.
- The reading room has derivations, comparisons between versions, and a searchable bibliography. Both languages share the same graph and layout. The half-lit circle in the toolbar adjusts the background nebula and remembers your setting in this browser.

## Sources and verification

The atlas owes its starting point to **Robin Zhang**, whose [preliminary note (v2)](https://hexagonmath.org/2611.00809v2) traces the ideas and papers behind the proof. The atlas gives an original English and Chinese guide to sections 1–6 and keeps the note’s page references and bibliography. In the original typography, Gχ denotes an individual corrected sum and 𝒢ψ the combination in equation (1.1).

The [pinned Lean community snapshot](https://github.com/leanprover-community/riemann-hypothesis/tree/884e2d0174803658e0acfbf795410576892d140f) supplies module imports and declaration line numbers. A proof-route edge explains how a mathematical result contributes to another step. A module-import edge records a dependency in the Lean source. The atlas records both in NeuG.

Some details differ between the note and the readable Lean version, including the normalization of the prime remainder, the zero-exclusion criterion, the local–global compatibility result used, and the number field parameters. The affected steps describe each difference. For the formal checks, see the [Lean FRO and Mathlib Initiative statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) and [MIT’s verification files for the shortened proof](https://math.mit.edu/~drew/shortgrh/).

Literature links preserve locators such as And82, Theorem 2.1 and BLGGT14, §1. Where available, bibliography entries link to a paper, publisher, archive, or author’s page. DOI matches use Crossref author and title metadata and the publication year when identifiable. Entries awaiting a direct link offer a catalog search. Citations from the Lean repository retain the verification status recorded upstream.

## Build and maintain the atlas

Install Node.js 20 or later, Git, Poppler’s `pdftotext`, and Zstandard’s `zstd`. The build uses the platform package for [NeuG 0.3.1 on npm](https://www.npmjs.com/package/@neug-ai/neug/v/0.3.1).

```bash
npm ci
npm run build
npm run preview
```

By default the build fetches the v2 PDF from Hexagon and the pinned Lean source. To use local copies, set `ATLAS_NOTE_PDF` to the PDF and `ATLAS_LEAN_REPO` to the Lean clone. The build checks the PDF’s SHA-256.

| To update | Edit |
| --- | --- |
| Proof steps and Lean anchors | [reading.mjs](reading.mjs) |
| Bilingual derivations | [proof-details.mjs](proof-details.mjs) |
| Guides to individual nodes | [route-readings.mjs](route-readings.mjs), [declaration-readings.mjs](declaration-readings.mjs), [context-readings.mjs](context-readings.mjs), and the existing descriptions of each source’s role |
| What each proof step contributes to the next | [route-transitions.mjs](route-transitions.mjs) |
| Source records and DOI matches | [sources.mjs](sources.mjs) and [doi.json](doi.json) |

The build checks that every node has a guide in both languages and each proof-route edge explains the mathematical connection. It writes the nodes and edges to NeuG, exports them through Cypher, and checks the result against `dist/graph.json`. To keep a database for local queries, set `ATLAS_GRAPH_DB` to a directory that does not yet exist.

```bash
ATLAS_GRAPH_DB=.work/atlas-db npm run build
node query.mjs .work/atlas-db 'MATCH (a:Entry)-[r:Link]->(b:Entry) WHERE a.id = "theta" RETURN r.relation, b.id ORDER BY r.relation, b.id'
```

Relations include proof inputs (`feeds`), module imports (`imports`), citations in the note (`cites`), numbered results (`cites-result`), their publications (`published-in`), results explicitly invoked by the note (`used-in`), and repository bibliography attributions (`attributed`). Proof and declaration-use arrows run from an input to the result that uses it. Imports point from a module to its dependency. Bibliographic references point from a citation to the work.

### Lean evidence

- `npm run verify:ci` uses an authenticated GitHub CLI, unzip, and zstd to verify the upstream Actions manifest for the pinned commit. It checks the source tree, Lake manifest, toolchain, 801 module records, and the axiom logs for five final theorems, then updates [lean-ci.json](lean-ci.json).
- [New.Main.ltar](evidence/New.Main.ltar) comes from the upstream CI cache. Its SHA-256 matches the manifest entry for `New.Main`. Every build reads the compiler’s `.ilean` index and matches seven named references in two zero-reflection proofs to their source spans. These produce the `compiler-reference` edges. References into Mathlib and TauCeti point to pinned commits.
- `npm run verify:lean` rechecks the compiler index and source spans offline and compares the propositions of the five exported declarations in `src/Main.lean` and `Challenge.lean`. The `term-dependency` edges are checked against proof source lines. When changing the pinned snapshot, recheck modules, declarations, and line-based citations.
- The reading room links to upstream build and axiom logs and identifies the version used for MIT’s independent kernel check. In a Lean checkout at the same commit with a completed Lake build, run `lake env lean scripts/PrintAxioms.lean` to print the axioms of the five theorems.

## GitHub Pages and artwork

After editing graph content, run `npm run snapshot` and commit the generated data. On a push to `main`, GitHub Actions publishes [web/](web/) together with the verified graph and logo from [snapshot/](snapshot/). The browser reads the graph as a static file.

The [official NeuG logo](https://github.com/alibaba/neug/blob/main/img/neug-logo-dark.png) appears in the *Powered by NeuG* credit. [LMFDB](https://www.lmfdb.org/zeros/zeta/) supplies the zeta-zero ordinates. ImageGen produced the two background illustrations, [critical-spectrum.webp](web/critical-spectrum.webp) and [deep-field.webp](web/deep-field.webp). The interactive stars, arrows, and paths are SVG elements drawn from the NeuG graph. [NeuG on GitHub](https://github.com/alibaba/neug)
