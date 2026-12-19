# Jewel Property Serve — website

The new **jewelps.co.uk**, built with SvelteKit 2 + Svelte 5 + Tailwind CSS v3 and deployed on Vercel.
Follows the Jewel Enterprise Brand Guidelines 2026 (PS Blue `#135EAA`, Jewel Gold `#C09A51`, PS Grey `#BBBBBB`; Switzer for headings, Geom Graphic for body).

## Pages

| Route | What's there |
| --- | --- |
| `/` | Interactive three.js jewel hero (`src/lib/components/jewel/`) the page slides over, services, intro + count-up stats, scroll-progress process, trades index, testimonials with the Google rating, Ecologi, CTA |
| `/about` | Story, mission, CEO quote, four brand values, Ecologi, testimonials |
| `/refurbishment` | Kitchens, bathrooms, carpentry & joinery, tiling, decoration, completed projects |
| `/maintenance` | All 17 maintenance services, commercial cleaning, managing-agent support, completed projects |
| `/building-safety` | Building safety (BSR) work across refurbishment and maintenance |
| `/emergency` | 24/7 emergency callout: leaks, roof repairs, make-safe, board-up, drying |
| `/insurance-claims` | How Jewel handles insurance claims, for insurers and loss adjusters |
| `/managing-agents` | Portfolio maintenance for managing agents and block managers, Chiltern Court |
| `/fire-flood-restoration` | Restoration services, four-step claims process |
| `/contact` | Contact cards, emergency call panel, the guided callout and quote request with photos (server action), FAQs |
| `/brochure` | The active brochure from the admin builder, viewable as A4 pages + "Download PDF" |
| `/rtw` | Right to Work check tool (internal compliance; noindex, blocked in robots.txt) |
| `/privacy` | Privacy notice |
| `/terms` | Consumer terms and conditions, with the cancellation form |
| `/business-terms` | Business terms and conditions |
| `/sitemap.xml`, `/robots.txt` | Generated |

Old Webflow URLs (`/about-us-jewel-property-serve.html` etc.) 301-redirect to the new routes, from the list in `src/lib/server/old-addresses.js`, applied in `src/hooks.server.js`.

## Where things live

- **All copy & data** — `src/lib/site.js` (nav, services, testimonials, FAQs, contact details).
- **Brand colours / fonts** — `tailwind.config.js` and `src/app.css`.
- **Motion** — `src/lib/motion.js` (`reveal`, `parallax`, `countUp` actions + lazy-loaded GSAP). Everything respects `prefers-reduced-motion`.
- **Header / footer / mobile menu / sticky call bar** — `src/routes/+layout.svelte`.
- **Shared sections** — `src/lib/components/` (PageHero, Testimonials, GoogleRating, CtaBand, Faq, Accreditations, Seo, Icon), with each page's own parts in a folder beside them (`home/`, `contact/`, `maintenance/`, `projects/`, `legal/`, `jewel/`).
- **Logos** — `static/images/logos/` (from the official logo pack).
- **Photography** — `static/images/photos/` (self-hosted asset library recovered from the old Webflow site); the picker groups live in `src/lib/data/photos.js`.
- **Brochure builder** — templates & default content in `src/lib/brochure/`, A4 page renderers in `src/lib/components/brochure/`, data access in `src/lib/server/brochures.js`, PDF rendering in `src/lib/server/pdf.js`.
- **Admin area** — `src/routes/admin/` (see below); shared admin look in `src/routes/admin/admin.css`, auth in `src/lib/server/auth.js`, Supabase client + storage in `src/lib/server/db.js`.

## Admin area

There's a full admin at **`/admin`** (not linked from the public site, `noindex`, blocked in `robots.txt`) — the same
structure and look as the jewelbb.co.uk admin:

- **Enquiries** — every contact-form submission is stored in Supabase and shown as an inbox: unread badge, open to read
  (marks it read), reply-by-email, archive/restore, delete, pagination. Each submission is also emailed to
  `enquiries@jewelps.co.uk` via Resend, so you get both.
- **Media** — a photo library backed by Supabase Storage (public `media` bucket). Photos upload straight to storage at
  full resolution via short-lived signed URLs (sidesteps Vercel's ~4.5 MB body cap), and every image the site ships
  with is browsable too, with copy-URL everywhere.
- **Brochures** — the full brochure builder from jewelbb.co.uk, redesigned for the PS brand. Compose print-quality A4
  brochures page by page from designed templates (cover, introduction, services, process, case-study spreads, gallery,
  team, testimonials, back cover), with a live A4 preview and the media picker on every image field. Keep brochures in
  draft and make one **active** — that's what visitors see at `/brochure` and download as a PDF. PDFs are rendered
  server-side with headless Chromium (`puppeteer-core` + `@sparticuz/chromium`), so the output is identical to the
  designed pages every time. A new brochure can be seeded from the built-in Jewel PS layout, which is also the fallback
  shown at `/brochure` before anything is published.
- **Reviews** — ask a past client for a Google review: name, email and (optionally) the work done. They get a short
  email via Resend with a button to our Google review page; replies go to `enquiries@`. Every request is listed
  (`review_requests` table) and a second ask to the same address needs a tick, so nobody is asked twice by accident.
- **Text and Photos** — change the words and photos on the site's pages without a code change.
- **Projects** — the completed projects shown on the refurbishment and maintenance pages.
- **Accreditations** — the schemes shown on the site with their expiry dates. A daily Vercel cron
  (`/api/cron/accreditation-expiry`, 07:00 UTC) emails the office before one expires.
- **RTW checks** — every Right to Work check completed at `/rtw` (Jeremy's guided check tool, entity `JPS`) is logged
  to a register viewable here; the tool's copy-row and print outputs are unchanged.
- **Login** — one shared username/password from env vars, held in a signed `httpOnly` cookie for 8 hours. No accounts
  table, no third-party auth. Rate-limited against brute force (see *Security* below).
- **Supabase** — talked to over plain `fetch` with the service-role key (no SDK). Tables have RLS enabled with no
  policies, so nothing is reachable with the public anon key.

If Supabase isn't configured the public site is unaffected: the form still delivers via the webhook, `/brochure` shows
the built-in default, and the dashboard explains what's missing.

**Setup (once):**

1. In the Jewel PS Supabase project's **SQL Editor**, run `supabase/schema.sql` (enquiries + login-attempt log),
   `supabase/2026-08-26-admin.sql` (media bucket, brochures, RTW register) and
   `supabase/2026-09-04-security-hardening.sql` (locks the public API roles out, adds the login-attempt log to an
   existing database). *The first two have already been applied to the live `jewel-ps` project; run the hardening
   script there once — it's safe on live data.* (Existing database? Don't re-run `schema.sql` — see *Database
   migrations* below.)
2. **Project Settings → API**: copy the **Project URL** and **service_role** key into `SUPABASE_URL` /
   `SUPABASE_SERVICE_ROLE_KEY` (locally in `.env`, and on Vercel). The service-role key bypasses RLS — server only,
   never commit it.
3. Set `ADMIN_USERNAME` / `ADMIN_PASSWORD` (and ideally a random `ADMIN_SESSION_SECRET`) for the login.
4. Redeploy, then sign in at `/admin`.

**PDF generation** — on Vercel nothing to configure (`@sparticuz/chromium` is bundled; the routes set
`maxDuration: 60`). Locally it uses an installed Chrome/Chromium automatically, or set `PDF_CHROME_PATH`.

### Database migrations

`schema.sql` is for a **fresh** database. On the live database, apply changes with the dated, standalone files in
`supabase/` instead — each is additive, idempotent and safe to re-run:

| File | Adds |
| --- | --- |
| `2026-08-26-admin.sql` | `media` storage bucket, `brochures` + `brochure_pages` (brochure builder), `rtw_submissions` (RTW register) |
| `2026-09-04-security-hardening.sql` | RLS on every table, public API roles revoked, `admin_login_attempts` table (see *Security*) |

Those files were run by hand and stay where they are. **New migrations go in `migrations/`** at the repository root,
named `YYYY-MM-DD-<what-it-does>.sql`: when a pull request merges, the `run migrations` workflow
(`.github/workflows/run-migrations.yml`, `scripts/run-added-migrations.sh`) runs every file the merge added there, in
filename order and one transaction each, against the repository secret `SUPABASE_DB_URL`. Nothing under `supabase/` is
ever run by it, and a file already on `main` never runs again.

| File in `migrations/` | Adds |
| --- | --- |
| `2026-11-04-review-requests.sql` | `review_requests` (Google review asks) |
| `2026-11-13-accreditations.sql` | `accreditations` (schemes and their expiry dates) |
| `2026-11-13-site-photos.sql` | `site_photos` (page photos changed from the admin) |
| `2026-11-13-site-text.sql` | `site_text` (page text changed from the admin) |
| `2026-11-23-completed-projects.sql` | `completed_projects` |

## Security

**Database.** Every table has row-level security enabled with **no policies**. The site's server code authenticates
with the `service_role` key, which bypasses RLS; the public `anon`/`authenticated` keys are never used and see nothing.
As a second layer, `2026-09-04-security-hardening.sql` also revokes the table privileges Supabase grants those public
roles by default (and stops future tables getting them), so even if RLS were switched off by mistake the public keys
still couldn't read or write anything. The script ends with a report — every table should show `rls_enabled = true`,
`policies = 0`, `anon_access = false`, `service_role_access = true`. If a table is ever meant to be read with the anon
key, it needs both a policy *and* an explicit `grant select on public.<table> to anon`. The public `media` storage
bucket is unaffected — uploaded photos keep serving as before.

**Admin area (`/admin`).** Guarded in `src/hooks.server.js` for every request whose path starts with `/admin` (except
the login page): the `jps_admin` cookie must carry a valid, unexpired HMAC-SHA256 signature. The cookie is `HttpOnly`,
`Secure`, `SameSite=Lax` and lasts 8 hours; SvelteKit's built-in origin check protects the login/logout forms from
CSRF. Credentials and signatures are compared in constant time. The login is rate-limited — after **5 failed attempts
from one IP within 15 minutes** further attempts are refused until the window passes (attempts are logged in
`admin_login_attempts`, so the limit survives redeploys; a wrong password also costs a one-second delay). Every
`/admin` response is sent with `Cache-Control: no-store`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`,
`Referrer-Policy: same-origin` and `X-Robots-Tag: noindex`. Failed and refused logins appear in the Vercel function
logs as `Admin login failed for <ip>` / `Admin login refused for <ip>`.

To sign every admin out at once (e.g. after a shared laptop goes missing), change `ADMIN_SESSION_SECRET` in Vercel and
redeploy.

## Settings on Vercel

The site is live at jewelps.co.uk. These are the settings it reads, and what each switches on.

1. **Photography** — `VITE_IMG_BASE=/images/photos` makes the site serve the photo library from
   `static/images/photos/`. (`scripts/fetch-assets.sh` remains only as a fallback.)
2. **Contact form email** — enquiries are emailed via [Resend](https://resend.com) (the `jewelps.co.uk` domain is
   verified there). Set `RESEND_API_KEY` in Vercel → Settings → Environment Variables; optionally `CONTACT_TO_EMAIL`
   (default `enquiries@jewelps.co.uk`) and `CONTACT_FROM_EMAIL` (default `website@jewelps.co.uk` — must be on the
   verified domain). Emails have Reply-To set to the enquirer, so replying answers them directly. The old
   `FORM_WEBHOOK_URL` (n8n) path still works as an optional extra. With nothing configured, the form shows an
   "email us instead" fallback with a pre-filled mailto.
3. **Geom Graphic** — still to do: the licensed body font isn't in the repo; Outfit is the stand-in. Drop the `.woff2` files into `static/fonts/` and uncomment the `GEOM` block at the top of `src/app.css`.
4. **Google Analytics** — set `PUBLIC_GA_MEASUREMENT_ID` (the GA4 Measurement ID, `G-…`) in Vercel → Settings →
   Environment Variables and redeploy. Until it is set nothing loads and no banner shows. Once set, visitors are asked
   once whether they accept analytics cookies (`src/lib/components/analytics/`); Google's tag loads only after they
   accept, and "Cookie choices" in the footer lets them change their mind. Two events are sent: `generate_lead` when the
   contact form is sent and `phone_tap` when a phone number is tapped, each with the page it happened on. Mark
   `generate_lead` as a key event in GA4 so it counts as a conversion. The privacy notice must describe the analytics
   before the variable is set.
5. **Google reviews** — set `GOOGLE_PLACE_ID` (the Business Profile's Place ID, the part after `placeid=` in its
   "Ask for reviews" link) and `GOOGLE_PLACES_API_KEY` (a Google Cloud key with Places API (New) enabled, restricted
   to that API) in Vercel → Settings → Environment Variables and redeploy. With both, the homepage shows the live star
   rating and review count beside the testimonials (`src/lib/server/google-reviews.js`, read at most every six hours).
   The Place ID alone gives the "Review us on Google" link and lets the office send review requests from
   `/admin/reviews`. Neither set, the homepage shows neither.
6. **Accreditation reminders** — `CRON_SECRET` signs Vercel's daily call to the reminder; until it is set, only
   Vercel's own scheduler is let in.

The terms are the `/terms` and `/business-terms` pages. `static/documents/terms-and-conditions.pdf` (from
`scripts/terms-and-conditions.html`) is the August 2026 draft they replaced, kept only for anything that still links
to it.

The business details Google reads (address, phone, office hours, 24/7 emergency line, areas served and every service)
are LocalBusiness structured data built from `src/lib/site.js` by `src/lib/seo/` and rendered on every public page.

## Local development

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build
npm run preview      # builds, then serves the production build on http://localhost:4173
npm run check        # svelte-check (passes with 0 errors)
```

Copy `.env.example` to `.env` for local environment variables.

## Deploy to Vercel

Push to GitHub, import the repo in Vercel (framework auto-detects as SvelteKit), add the environment variables above, deploy.

<!-- code-quality:start -->
## Code quality

<table><tr><td align="center">
<strong>Code quality score</strong><h2>91.2%</h2>
<sub>measured 2026-12-18 · project-process kit 1.71.3</sub>
</td></tr></table>

630 files · frontend 289 · tooling 140 · shared 80 · backend 47 · tests 25 · docs 18 · infrastructure 14 · database 8 · api 8 · other 1

<details>
<summary><strong>How the 91.2% is made up</strong></summary>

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

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

</details>

<details>
<summary><strong>The repository by area: 630 files</strong></summary>

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| frontend | 289 | 187 | 8,177 |
| tooling | 140 | 0 | 0 |
| shared | 80 | 80 | 3,701 |
| backend | 47 | 47 | 2,929 |
| tests | 25 | 0 | 0 |
| docs | 18 | 0 | 0 |
| infrastructure | 14 | 0 | 0 |
| database | 8 | 0 | 0 |
| api | 8 | 8 | 264 |
| other | 1 | 1 | 4 |
| **whole repository** | **630** | **323** | **15,075** |

</details>

<details>
<summary><strong>The refactoring plan: 19 steps, in order</strong></summary>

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

… and 9 more steps. The whole plan, with the measured detail, is in [`tools/refactor/refactor-plan.md`](tools/refactor/refactor-plan.md).

</details>

<!-- code-quality:end -->
