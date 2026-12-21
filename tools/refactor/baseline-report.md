# Refactor audit

Generated 2026-12-21 01:53 UTC.

## Headline

**Code quality score 91.3%.** **9 of 331 source files are over the 100-line limit (2.7%)**; the worst file is 316 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **90.7%** | **60** | |
| Files over the line limit | 9 in 331 files | 94.6% | 10 | 50% of files |
| Worst file, in limits over | 2.16 | 76.0% | 5 | 9 |
| Functions over the line limit | 6 in 291 functions | 91.8% | 8 | 25% of functions |
| Else blocks | 3 in 417 branches | 98.6% | 5 | 50% of branches |
| Duplication % | 0.27 | 98.7% | 8 | 20 |
| Explanatory comment lines | 76 in 15.35 thousand lines | 90.1% | 4 | 50 per thousand lines |
| Inline magic values | 62 in 15.35 thousand lines | 79.8% | 4 | 20 per thousand lines |
| Orphan components and functions | 11 in 450 components and functions | 75.6% | 4 | 10% of components and functions |
| Long member chain lines | 48 in 15.35 thousand lines | 89.6% | 4 | 30 per thousand lines |
| Deeply indented lines | 49 in 15.35 thousand lines | 89.4% | 4 | 30 per thousand lines |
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

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| frontend | 331 | 193 | 8,350 |
| tooling | 140 | 0 | 0 |
| shared | 82 | 82 | 3,796 |
| backend | 47 | 47 | 2,929 |
| tests | 25 | 0 | 0 |
| docs | 18 | 0 | 0 |
| infrastructure | 14 | 0 | 0 |
| database | 9 | 0 | 0 |
| api | 8 | 8 | 266 |
| other | 1 | 1 | 4 |
| **whole repository** | **675** | **331** | **15,345** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 9, totalFiles: 331, totalLines: 15345, worstFileLines: 316, worstFileTimesOverLimit: 2.16 |
| functionShape | limit: 30, functionsOverLimit: 6, totalFunctions: 291, elseBlocks: 3, ifBlocks: 417, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 3, duplicatedLines: 52, totalLines: 19250, duplicatedPercentage: 0.27 |
| naming | bannedAbbreviationHits: 146, unprefixedBooleans: 26 |
| comments | explanatoryCommentLines: 76, filesWithComments: 24, taskMarkers: 0 |
| magicValues | inlineHexColours: 57, inlineStyleAttributes: 5, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 48, deeplyIndentedLines: 49, overlongLines: 300, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 10, literalComparisonLines: 26, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 291 |
| designPatterns | roleFamilies: 15, predictedFiles: 20, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 31, components: 159, orphanComponents: 11, averagePageLines: 55 |
| siteDefinition | skipped: no siteDefinition catalogue in rules.json |
| inputValidation | schemaTables: 7, limitedColumns: 11, writeDoors: 0, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| siteCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 675, frontend: 331, tooling: 140, shared: 82, backend: 47, tests: 25, docs: 18, infrastructure: 14, database: 9, api: 8, other: 1 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 91.2% | 91.3% | — |
| fileLength.filesOverLimit | 9 | 9 | held |
| fileLength.worstFileLines | 316 | 316 | held |
| functionShape.functionsOverLimit | 6 | 6 | held |
| functionShape.elseBlocks | 3 | 3 | held |
| duplication.duplicatedPercentage | 0.27 | 0.27 | held |
| comments.explanatoryCommentLines | 76 | 76 | held |
| magicValues.inlineHexColours | 57 | 57 | held |
| inventory.orphanComponents | 11 | 11 | held |
| orphans.orphanFunctions | 0 | 0 | held |
| prose.longMemberChainLines | 48 | 48 | held |
| prose.deeplyIndentedLines | 49 | 49 | held |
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
| src/lib/server/brochures.js | 316 |
| src/lib/brochure/templates.js | 282 |
| src/lib/site.js | 279 |
| src/lib/server/db.js | 230 |
| src/lib/brochure/defaults.js | 186 |
| src/lib/motion.js | 168 |
| src/lib/server/auth.js | 154 |
| src/lib/server/email.js | 121 |
| src/lib/server/login-attempts.js | 113 |

Full detail, including every offender list, is in `audit.json`.
