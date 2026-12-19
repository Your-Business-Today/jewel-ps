# Refactor audit — baseline v3, after round 3

Generated 2026-12-18 from refactor/round-3, replacing the baseline taken when kit 1.71.3 was carried.

Designs: not set up. The site has no widget catalogue in `tools/refactor/rules.json` and no site definition, so neither "Check the site against the brand" nor "Check the widgets against their designs" (`widget-design`) has been run. Kit: the round could not read the kit's `main` from this environment, so it went on with kit 1.71.3, the version the repository carries.

## Headline

**Code quality score 90.0% → 91.2%.** **9 of 323 source files are over the 100-line limit (2.8%)**, down from 18; the worst file is `src/lib/server/brochures.js` at 316 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **90.6%** | **60** | |
| Files over the line limit | 9 in 323 files | 94.4% | 10 | 50% of files |
| Worst file, in limits over | 2.16 | 76.0% | 5 | 9 |
| Functions over the line limit | 6 in 291 functions | 91.8% | 8 | 25% of functions |
| Else blocks | 3 in 417 branches | 98.6% | 5 | 50% of branches |
| Duplication % | 0.27 | 98.7% | 8 | 20 |
| Explanatory comment lines | 76 in 15.07 thousand lines | 89.9% | 4 | 50 per thousand lines |
| Inline magic values | 62 in 15.07 thousand lines | 79.4% | 4 | 20 per thousand lines |
| Orphan components and functions | 11 in 446 components and functions | 75.3% | 4 | 10% of components and functions |
| Long member chain lines | 48 in 15.07 thousand lines | 89.4% | 4 | 30 per thousand lines |
| Deeply indented lines | 49 in 15.07 thousand lines | 89.2% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 291 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 20 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **88.7%** | **20** | |
| Conditions with calls tangled inside calls | 10 in 417 branches | 90.4% | 8 | 25% of branches |
| Conditions compared to a raw literal | 26 in 417 branches | 75.1% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 291 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **not measured** | **0** | |
| Markup written by hand where a widget should be | not measured | not measured | — | 50% of widget slots |
| **Input validation** | | **not measured** | **0** | |
| Doors that write without checking their input against the columns | not measured | not measured | — | 50% of write doors |
| **Connector coverage** | | **not measured** | **0** | |
| Commands the site offers that the connector does not | not measured | not measured | — | 50% of site commands |
| Commands the connector offers that the site does not | not measured | not measured | — | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 9, totalFiles: 323, totalLines: 15075, worstFileLines: 316, worstFileTimesOverLimit: 2.16 |
| functionShape | limit: 30, functionsOverLimit: 6, totalFunctions: 291, elseBlocks: 3, ifBlocks: 417, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 3, duplicatedLines: 52, totalLines: 18975, duplicatedPercentage: 0.27 |
| naming | bannedAbbreviationHits: 145, unprefixedBooleans: 26 |
| comments | explanatoryCommentLines: 76, filesWithComments: 24, taskMarkers: 0 |
| magicValues | inlineHexColours: 57, inlineStyleAttributes: 5, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 48, deeplyIndentedLines: 49, overlongLines: 289, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 10, literalComparisonLines: 26, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 291 |
| designPatterns | roleFamilies: 15, predictedFiles: 20, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 29, components: 155, orphanComponents: 11, averagePageLines: 56 |
| siteDefinition | skipped: no siteDefinition catalogue in rules.json |
| inputValidation | schemaTables: 7, limitedColumns: 0, writeDoors: 0, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| siteCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 630, frontend: 289, tooling: 140, shared: 80, backend: 47, tests: 25, docs: 18, infrastructure: 14, database: 8, api: 8, other: 1 |

## Round 3 — the long views broken out

The round took every Pass 2 step the plan named, in order: nine views over the limit, each broken into components that own their markup, their functions and their scoped styles, so every route draws as it did. Where the site already had the widget a block was writing by hand, the block adopted it instead of becoming a new component. The gate held after every step.

- **`src/routes/admin/+layout.svelte` 212 → 28**: the admin bar becomes `AdminNav`, made of `AdminBrand`, `AdminLinks` (the section links, their current-page test and the enquiry badge) and `AdminSessionLinks` (view site and log out), each with the styles that were scoped to it.
- **`src/routes/+layout.svelte` 202 → 72**: the site header, primary nav, menu button, mobile menu, footer and mobile call bar become components in `components/layout/`; the header and the mobile menu now share one test of which section is current (`src/lib/navigation.js`, compared against a named home path) instead of repeating it.
- **`src/lib/components/admin/ImagePicker.svelte` 195 → 91**: its head, its notices and one titled photo grid (`PickerImageGrid`, used for the uploaded photos and for each image group, where the markup was written twice) move to `components/admin/picker/`. The group heading takes a class of its own so the admin `h4` rule does not reach it.
- **`src/routes/admin/login/+page.svelte` 179 → 80**: `LoginNotices` (not configured, error, logged in) and `LoginForm`, which keeps its own submitting state and enhance handler.
- **`src/lib/components/brochure/PageProjectDetail.svelte` 155 → 93**: the key features and the value and duration become `ProjectFeatures` and `ProjectStats`; the hairline and the small field label they share become the brochure type styles `.b-hairline` and `.b-field-label` in `brochure.css`, beside `.b-kicker` and `.b-rule`.
- **`src/lib/components/brochure/PageBackCover.svelte` 140 → 74**: `BackCoverContact` and `BackCoverFoot`.
- **`src/lib/components/brochure/PageTeam.svelte` 127 → 89**: the accreditation logo row becomes `TeamAccreditations`.
- **`src/routes/about/+page.svelte` 122 → 34**: our story, our mission, the leadership quote and our values become section components in `components/about/`.
- **`src/routes/fire-flood-restoration/+page.svelte` 112 → 46**: the intro becomes `RestorationIntro`; the services and the steps adopt the shared `SectionIntro`, `NumberedList` and `StepCards` that the insurance claims, emergency, managing agents and building safety pages already use.
- **Left, with a reason — the 11 orphan components**: every one is a brochure page template (`PageCover` … `PageBackCover`) that `BrochureDoc.svelte` renders through its template lookup (`components[page.template]`), so each has a caller and none was removed. The reading counts only a component written as a tag, so it will keep counting them.
- **Held**: functions over the limit 6, else blocks 3, inline hex colours 57, member chains 48, tangled conditions 10, literal comparisons 26 (the one the new navigation test added was named before the step was committed), orphan functions 0, predicted files missing 0. Comment lines fell 84 → 76, deeply indented lines 83 → 49, duplication 0.28% → 0.27%.
- **Division signature**: source files rose 296 → 323 and components 130 → 155, as nine long views became the components inside them.

## The journey so far

| Figure | v2 (kit 1.71.3) | round 3 start | v3 |
| --- | --- | --- | --- |
| Code quality score | 89.9% | 90.0% | **91.2%** |
| Worst file | 321 | 316 | **316** |
| Average page length | 64 | — | **56** |
| Duplication | 0.28% | 0.28% | **0.27%** |
| Else blocks | 3 | 3 | **3** |
| Functions over the limit | 6 | 6 | **6** |
| Files over the limit | 18 | 18 | **9** |

## Worst files by length

| File | Lines |
| --- | --- |
| src/lib/server/brochures.js | 316 |
| src/lib/brochure/templates.js | 282 |
| src/lib/site.js | 274 |
| src/lib/server/db.js | 230 |
| src/lib/brochure/defaults.js | 186 |
| src/lib/motion.js | 168 |
| src/lib/server/auth.js | 154 |
| src/lib/server/email.js | 121 |
| src/lib/server/login-attempts.js | 113 |

## Next round, named

1. Remove the 11 components and functions nothing calls (the brochure page templates above: each has a caller through the template lookup).
2. Divide `src/lib/server/brochures.js` (316 lines) into the units its pattern names.
3. Divide `src/lib/brochure/templates.js` (282 lines) into the units its pattern names.
4. Divide `src/lib/site.js` (274 lines) into the units its pattern names.
5. Divide `src/lib/server/db.js` (230 lines) into the units its pattern names.

Every view is now under the limit; the worst file is `src/lib/server/brochures.js`, the brochure store, whose nineteen functions are all short but all in one file.
