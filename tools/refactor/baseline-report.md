# Refactor audit

Generated 2026-12-17 00:26 UTC.

## Headline

**Code quality score 89.9%.** **18 of 296 source files are over the 100-line limit (6.1%)**; the worst file is 321 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **88.7%** | **60** | |
| Files over the line limit | 18 in 296 files | 87.8% | 10 | 50% of files |
| Worst file, in limits over | 2.21 | 75.4% | 5 | 9 |
| Functions over the line limit | 6 in 290 functions | 91.7% | 8 | 25% of functions |
| Else blocks | 3 in 416 branches | 98.6% | 5 | 50% of branches |
| Duplication % | 0.28 | 98.6% | 8 | 20 |
| Explanatory comment lines | 84 in 14.86 thousand lines | 88.7% | 4 | 50 per thousand lines |
| Inline magic values | 62 in 14.86 thousand lines | 79.1% | 4 | 20 per thousand lines |
| Orphan components and functions | 11 in 420 components and functions | 73.8% | 4 | 10% of components and functions |
| Long member chain lines | 48 in 14.86 thousand lines | 89.2% | 4 | 30 per thousand lines |
| Deeply indented lines | 83 in 14.86 thousand lines | 81.4% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 290 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 20 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **88.7%** | **20** | |
| Conditions with calls tangled inside calls | 10 in 416 branches | 90.4% | 8 | 25% of branches |
| Conditions compared to a raw literal | 26 in 416 branches | 75.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 290 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **not measured** | **0** | |
| Markup written by hand where a widget should be | not measured | not measured | — | 50% of widget slots |
| **Input validation** | | **not measured** | **0** | |
| Doors that write without checking their input against the columns | not measured | not measured | — | 50% of write doors |
| **Connector coverage** | | **not measured** | **0** | |
| Commands the site offers that the connector does not | not measured | not measured | — | 50% of site commands |
| Commands the connector offers that the site does not | not measured | not measured | — | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| frontend | 264 | 162 | 8,030 |
| tooling | 136 | 0 | 0 |
| shared | 78 | 78 | 3,636 |
| backend | 47 | 47 | 2,929 |
| tests | 24 | 0 | 0 |
| docs | 17 | 0 | 0 |
| infrastructure | 14 | 0 | 0 |
| database | 8 | 0 | 0 |
| api | 8 | 8 | 264 |
| other | 1 | 1 | 4 |
| **whole repository** | **597** | **296** | **14,863** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 18, totalFiles: 296, totalLines: 14863, worstFileLines: 321, worstFileTimesOverLimit: 2.21 |
| functionShape | limit: 30, functionsOverLimit: 6, totalFunctions: 290, elseBlocks: 3, ifBlocks: 416, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 3, duplicatedLines: 52, totalLines: 18779, duplicatedPercentage: 0.28 |
| naming | bannedAbbreviationHits: 145, unprefixedBooleans: 26 |
| comments | explanatoryCommentLines: 84, filesWithComments: 23, taskMarkers: 0 |
| magicValues | inlineHexColours: 57, inlineStyleAttributes: 5, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 48, deeplyIndentedLines: 83, overlongLines: 288, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 10, literalComparisonLines: 26, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 290 |
| designPatterns | roleFamilies: 13, predictedFiles: 20, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 29, components: 130, orphanComponents: 11, averagePageLines: 64 |
| siteDefinition | skipped: no siteDefinition catalogue in rules.json |
| inputValidation | schemaTables: 7, limitedColumns: 0, writeDoors: 0, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| siteCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 597, frontend: 264, tooling: 136, shared: 78, backend: 47, tests: 24, docs: 17, infrastructure: 14, database: 8, api: 8, other: 1 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 89.9% | 89.9% | — |
| fileLength.filesOverLimit | 18 | 18 | held |
| fileLength.worstFileLines | 321 | 321 | held |
| functionShape.functionsOverLimit | 6 | 6 | held |
| functionShape.elseBlocks | 3 | 3 | held |
| duplication.duplicatedPercentage | 0.28 | 0.28 | held |
| comments.explanatoryCommentLines | 84 | 84 | held |
| magicValues.inlineHexColours | 57 | 57 | held |
| inventory.orphanComponents | 11 | 11 | held |
| orphans.orphanFunctions | 0 | 0 | held |
| prose.longMemberChainLines | 48 | 48 | held |
| prose.deeplyIndentedLines | 83 | 83 | held |
| functionNames.overlongFunctionNames | 0 | 0 | held |
| accessorNames.gluedAccessorNames | 0 | 0 | held |
| conditions.tangledConditionLines | 10 | 10 | held |
| conditions.literalComparisonLines | 26 | 26 | held |
| designPatterns.predictedFilesMissing | 0 | 0 | held |
| siteDefinition.handRolledElements | None | None | — |
| siteDefinition.boxedContentWidgets | None | None | — |
| inputValidation.unvalidatedDoors | 0 | 0 | held |
| inputValidation.looserLimits | 0 | 0 | held |
| connectorCoverage.commandsWithoutConnector | None | None | — |
| siteCoverage.commandsWithoutSite | None | None | — |

## Worst files by length

| File | Lines |
| --- | --- |
| src/lib/site.js | 321 |
| src/lib/server/brochures.js | 316 |
| src/lib/brochure/templates.js | 282 |
| src/lib/server/db.js | 230 |
| src/routes/admin/+layout.svelte | 212 |
| src/routes/+layout.svelte | 202 |
| src/lib/components/admin/ImagePicker.svelte | 195 |
| src/lib/brochure/defaults.js | 186 |
| src/routes/admin/login/+page.svelte | 179 |
| src/lib/motion.js | 168 |
| src/lib/components/brochure/PageProjectDetail.svelte | 155 |
| src/lib/server/auth.js | 154 |
| src/lib/components/brochure/PageBackCover.svelte | 140 |
| src/lib/components/brochure/PageTeam.svelte | 127 |
| src/routes/about/+page.svelte | 122 |
| src/lib/server/email.js | 121 |
| src/lib/server/login-attempts.js | 113 |
| src/routes/fire-flood-restoration/+page.svelte | 112 |

Full detail, including every offender list, is in `audit.json`.
