# Refactoring plan

Written by the code quality check at a score of 91.2%. These are the steps a refactor of this repository follows, in this order; a round takes the next steps from the top. The plan is measured, so a finished step is gone the next time the check runs. The facts are measured; the judgement is the round's.

## The order

**Pass 3 — Utility function identification**

1. Remove the 11 components and functions nothing calls. Listed in audit.json under details.orphans and details.inventory.offenders.orphans; confirm each has no caller before it goes.

**Pass 4 — Design pattern identification**

2. Divide `src/lib/server/brochures.js` (316 lines) into the units its pattern names. 19 functions; the longest is 20 lines.
3. Divide `src/lib/brochure/templates.js` (282 lines) into the units its pattern names. 1 functions; the longest is 3 lines.
4. Divide `src/lib/site.js` (274 lines) into the units its pattern names. 0 functions; the longest is 0 lines.
5. Divide `src/lib/server/db.js` (230 lines) into the units its pattern names. 16 functions; the longest is 19 lines.
6. Divide `src/lib/brochure/defaults.js` (186 lines) into the units its pattern names. 1 functions; the longest is 168 lines.
7. Divide `src/lib/motion.js` (168 lines) into the units its pattern names. 8 functions; the longest is 26 lines.
8. Divide `src/lib/server/auth.js` (154 lines) into the units its pattern names. 13 functions; the longest is 13 lines.
9. Divide `src/lib/server/email.js` (121 lines) into the units its pattern names. 4 functions; the longest is 83 lines.
10. Divide `src/lib/server/login-attempts.js` (113 lines) into the units its pattern names. 4 functions; the longest is 25 lines.

**Pass 5 — The sweep to zero**

11. Conditions compared to a raw literal: 26 to zero. Scores 75.1% at weight 6; the offenders are in audit.json under details.conditions, fifty at a time.
12. Inline magic values: 62 to zero. Scores 79.4% at weight 4; the offenders are in audit.json under details.magicValues, fifty at a time.
13. Deeply indented lines: 49 to zero. Scores 89.2% at weight 4; the offenders are in audit.json under details.prose, fifty at a time.
14. Long member chain lines: 48 to zero. Scores 89.4% at weight 4; the offenders are in audit.json under details.prose, fifty at a time.
15. Explanatory comment lines: 76 to zero. Scores 89.9% at weight 4; the offenders are in audit.json under details.comments, fifty at a time.
16. Conditions with calls tangled inside calls: 10 to zero. Scores 90.4% at weight 8; the offenders are in audit.json under details.conditions, fifty at a time.
17. Functions over the line limit: 6 to zero. Scores 91.8% at weight 8; the offenders are in audit.json under details.functionShape, fifty at a time.
18. Else blocks: 3 to zero. Scores 98.6% at weight 5; the offenders are in audit.json under details.functionShape, fifty at a time.
19. Duplication %: 0.27 to zero. Scores 98.7% at weight 8; the offenders are in audit.json under details.duplication, fifty at a time.

## The detail behind the first targets

### `src/lib/server/brochures.js` — 316 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| listBrochures | 45 | 15 | `src/routes/admin/brochure/+page.server.js` | — |
| getBrochure | 65 | 13 | `src/routes/admin/brochure/[id]/+page.server.js`, `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.js`, `src/routes/admin/brochure/[id]/pdf/+server.js`, `src/routes/brochure/print/[id]/+page.server.js` | — |
| getActiveBrochure | 83 | 18 | `src/routes/brochure/+page.server.js`, `src/routes/brochure/pdf/+server.js` | — |
| fallbackBrochure | 106 | 20 | `src/routes/brochure/+page.server.js`, `src/routes/brochure/print/[id]/+page.server.js` | — |
| createBrochure | 134 | 17 | `src/routes/admin/brochure/+page.server.js` | — |
| duplicateBrochure | 156 | 16 | `src/routes/admin/brochure/+page.server.js` | — |
| touchBrochure | 174 | 3 | — | — |
| setActiveBrochure | 182 | 4 | `src/routes/admin/brochure/+page.server.js`, `src/routes/admin/brochure/[id]/+page.server.js` | — |
| setDraftBrochure | 188 | 3 | `src/routes/admin/brochure/+page.server.js`, `src/routes/admin/brochure/[id]/+page.server.js` | — |
| deleteBrochure | 193 | 3 | `src/routes/admin/brochure/+page.server.js`, `src/routes/admin/brochure/[id]/+page.server.js` | — |
| nextSortOrder | 200 | 3 | — | — |
| addPage | 210 | 14 | `src/routes/admin/brochure/[id]/+page.server.js` | — |
| addProjectPages | 229 | 5 | `src/routes/admin/brochure/[id]/+page.server.js` | — |
| updatePage | 240 | 4 | `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.js` | — |
| deletePage | 249 | 4 | `src/routes/admin/brochure/[id]/+page.server.js`, `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.js` | — |
| duplicatePage | 258 | 12 | `src/routes/admin/brochure/[id]/+page.server.js` | — |
| movePage | 277 | 14 | `src/routes/admin/brochure/[id]/+page.server.js` | — |
| siteImageLibrary | 300 | 3 | `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.js` | — |
| uploadedImageLibrary | 308 | 9 | `src/routes/admin/+page.server.js`, `src/routes/admin/brochure/[id]/page/[pageId]/+page.server.js` | — |

### `src/lib/brochure/templates.js` — 282 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| templateName | 276 | 3 | `src/lib/components/admin/brochure-editor/BrochurePageRow.svelte` | — |

### `src/lib/site.js` — 274 lines

### `src/lib/server/db.js` — 230 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| baseUrl | 26 | 3 | — | — |
| serviceKey | 30 | 3 | — | — |
| dbConfigured | 34 | 3 | `src/lib/server/accreditations-store.js`, `src/lib/server/admin-record-actions.js`, `src/lib/server/brochures.js`, `src/lib/server/login-attempts.js` +20 | — |
| headers | 39 | 8 | — | — |
| restUrl | 49 | 3 | — | — |
| check | 57 | 7 | — | — |
| dbSelect | 71 | 5 | `src/lib/server/accreditations-store.js`, `src/lib/server/brochures.js`, `src/lib/server/login-attempts.js`, `src/lib/server/projects-store.js` +6 | — |
| dbCount | 82 | 10 | `src/routes/admin/+layout.server.js`, `src/routes/admin/+page.server.js`, `src/routes/admin/enquiries/+page.server.js`, `src/routes/admin/rtw/+page.server.js` | — |
| dbInsert | 99 | 10 | `src/lib/server/accreditations-store.js`, `src/lib/server/brochures.js`, `src/lib/server/login-attempts.js`, `src/lib/server/projects-store.js` +5 | — |
| dbUpdate | 115 | 8 | `src/lib/server/accreditations-store.js`, `src/lib/server/brochures.js`, `src/lib/server/projects-store.js`, `src/routes/admin/brochure/[id]/+page.server.js` +1 | — |
| dbUpdateWhere | 130 | 8 | `src/lib/server/brochures.js` | — |
| dbDelete | 143 | 7 | `src/lib/server/accreditations-store.js`, `src/lib/server/brochures.js`, `src/lib/server/projects-store.js`, `src/routes/admin/enquiries/+page.server.js` | — |
| dbDeleteWhere | 157 | 8 | `src/lib/server/login-attempts.js`, `src/lib/server/site-photos-store.js`, `src/lib/server/site-text-store.js` | — |
| storageSignedUpload | 177 | 16 | `src/routes/admin/api/media/+server.js` | — |
| storageList | 200 | 19 | `src/lib/server/brochures.js`, `src/routes/admin/accreditations/+page.server.js`, `src/routes/admin/media/+page.server.js`, `src/routes/admin/photos/+page.server.js` +1 | — |
| storageDelete | 224 | 7 | `src/routes/admin/media/+page.server.js` | — |

### `src/lib/brochure/defaults.js` — 186 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| defaultBrochurePages | 19 | 168 | `src/lib/server/brochures.js` | — |

### `src/lib/motion.js` — 168 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| getGsap | 14 | 13 | `src/lib/components/home/HomeHero.svelte`, `src/lib/components/home/HomeProcess.svelte` | — |
| prefersReducedMotion | 28 | 3 | `src/lib/components/home/HomeHero.svelte`, `src/lib/components/home/HomeProcess.svelte`, `src/lib/jewel/jewel-support.js` | — |
| initMotionPreference | 33 | 7 | `src/routes/+layout.svelte` | — |
| getRevealObserver | 43 | 16 | — | — |
| reveal | 65 | 15 | `src/lib/components/Accreditations.svelte`, `src/lib/components/BrochureOffer.svelte`, `src/lib/components/CtaBand.svelte`, `src/lib/components/Faq.svelte` +27 | — |
| parallax | 87 | 23 | `src/lib/components/PageHero.svelte`, `src/lib/components/Testimonials.svelte`, `src/lib/components/about/EcologiSection.svelte`, `src/lib/components/about/MissionSection.svelte` +6 | — |
| countUp | 117 | 26 | `src/lib/components/home/HomeIntro.svelte` | — |
| splitWords | 149 | 20 | `src/lib/components/home/HomeHero.svelte` | — |

### `src/lib/server/auth.js` — 154 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| b64url | 18 | 6 | — | — |
| hmac | 29 | 11 | — | — |
| envTrim | 44 | 3 | — | — |
| secret | 48 | 5 | — | — |
| credentialsConfigured | 54 | 3 | `src/routes/admin/login/+page.server.js` | — |
| safeEqual | 66 | 8 | — | — |
| checkCredentials | 84 | 13 | `src/routes/admin/login/+page.server.js` | — |
| createSessionToken | 98 | 4 | `src/routes/admin/login/+page.server.js` | — |
| verifySessionToken | 104 | 7 | `src/hooks.server.js`, `src/routes/admin/login/+page.server.js`, `src/routes/brochure/print/[id]/+page.server.js` | — |
| createPrintToken | 119 | 5 | `src/routes/admin/brochure/[id]/pdf/+server.js` | — |
| verifyPrintToken | 129 | 7 | `src/routes/brochure/print/[id]/+page.server.js` | — |
| setSessionCookie | 141 | 9 | `src/routes/admin/login/+page.server.js` | — |
| clearSessionCookie | 152 | 3 | `src/routes/admin/logout/+server.js` | — |

### `src/lib/server/email.js` — 121 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| envTrim | 15 | 3 | — | — |
| emailConfigured | 19 | 3 | `src/routes/admin/reviews/+page.server.js`, `src/routes/api/cron/accreditation-expiry/+server.js`, `src/routes/contact/+page.server.js` | — |
| escapeHtml | 24 | 7 | — | — |
| sendEnquiryEmail | 39 | 83 | `src/routes/contact/+page.server.js` | — |

### `src/lib/server/login-attempts.js` — 113 lines

| Function | Line | Lines | Imported by | Same body also in |
| --- | --- | --- | --- | --- |
| tableMissing | 44 | 3 | — | — |
| logFailure | 52 | 10 | — | — |
| loginLockState | 68 | 25 | `src/routes/admin/login/+page.server.js` | — |
| recordLoginAttempt | 100 | 14 | `src/routes/admin/login/+page.server.js` | — |
