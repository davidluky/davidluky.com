# Flight Recorder

Chronological log of the portfolio quality pass. Newest session appended at top of each section.

## 2026-12-04 — Dependency and security audit

David asked for a full audit: update every dependency with a known
vulnerability, run the security review on the whole project and fix what it
flags. Astro went to 7.4.14 (four moderate advisories, none reachable on a
static site). The review read the Worker, the Matheus gate, the scripts, the
pages and the git history. The gate, the session cookie and the eBay signature
check held. Fixed here: a `null` JSON body no longer crashes the eBay endpoint.

## 2026-12-04 — Study pages removed

David approved deleting the study pages too. Removed `public/estudo/` (46 files,
98 MB: guide, lessons, timer, slide reader and encrypted decks) and the two build
exceptions that existed only for it, in `scripts/validate-site.mjs` and
`tsconfig.json`. The files remain in git history up to `f3d327b`. 72 tests and
the static validation passed.

## 2026-12-04 — Study tab removed from the navigation

David asked to take the Study / Estudo tab off the site. Removed the link from
the desktop and mobile navigation and its two strings. The pages under
`/estudo/` stay published at their direct address; removing them was not
requested. The release gate stopped on a new critical `cross-spawn` advisory,
cleared by `npm audit fix` (lockfile only). 72 tests and the static validation
passed.

## 2026-11-28 — Oral exam hints and final study plan

Rechecked exam references across the 24 archived recordings and the Canvas
announcement. Kept the four oral priorities and added separately marked review
points on mass precision, fission power, moderator ratio, and reactivity units.
The plan starts with the student's completed chapters 1 and 2 and uses the slide
reader and practice cards through Monday. The mixed round uses three questions
and the priority round still covers all four topics. Mobile browser checks
passed both rounds and opened the linked fission-power practice card.

## 2026-11-28 — Original EGMN 610 Chapter 9 slides

Retrieved the 18-page Lec09 PDF from Canvas file 20475547 and added its exact
bytes to the existing encrypted slide library, bringing it to 18 decks and
451 pages. The 24 recordings in Modules match 23 archived SRT files and the
timestamped Lec09 transcript. The recently dated Lec06 part 2 PDF matched the
archived original by SHA-256. All 18 decks opened in PDF.js and the release
gate passed its 72 tests and static site validation.

## 2026-11-28 — Mobile reader for EGMN 610 slides

Added a [slide reader](/estudo/slides/) for the locally available original
lecture decks. The 17 optimized PDFs retain all 433 pages in the original order.
Only encrypted deck data is stored in the public repository and on the site.
The personal link unlocks it in the browser, where the user can page through,
zoom or save a PDF. The locally archived Chapter 9 recording supports the
existing dose review. Its original PDF was unavailable in the local archive.
The Node 24 release gate passed, including 72 tests and static site validation.

## 2026-11-27 — EGMN 610 chapter lessons

Added [Aulas do zero](https://davidluky.com/estudo/aulas/) with 69 original
teaching and practice cards across 11 chapters. Mapped the available lecture
decks and archived recordings to the textbook. Chapter 8 is supplementary and
excluded from mixed practice. Chapter 9 uses the archived recording for dose
concepts and labels book context. Both pages share the same timer and styles.
Focused checks cover links, chapter selection, hidden answers, and timer
completion. The archive establishes teaching coverage and suggested topics.

## 2026-11-27 — Transcript-backed oral practice for EGMN 610

Used the archived exam announcement and lecture captions to add a beginner
Chapter 2 entry point and four practice lessons. Lec09 at 48:16–49:30 suggests
photon interactions. Lec11 part 3 at 1:26:30–1:27:00 suggests the pressure-vessel
sketch. The announcement gives the X-ray tube and four-factor formula as
examples. Lec10 part 1 at 0:15 places Chapter 8 outside the taught material,
so detectors are extra and outside the mixed round. The guide cites clips
without reproducing caption text. The current Canvas module required sign-in.

## 2026-11-27 — EGMN 610 study tab

Added the Study / Estudo link to desktop and mobile navigation and placed the
study guide at [/estudo/](https://davidluky.com/estudo/). The guide covers the
X-ray tube, the November 27–30 plan, Chapters 1–11, and a timed four-question
oral mock. Its diagram, timer controls, hidden model answer, and a full mock
round were exercised in the browser before integration. The guide stays online
until the owner requests removal.

## 2026-11-05 — BioLegis and Ciências Elementares in the catalog; four cards refreshed

David asked to list every site and project still missing and refresh the rest.
Swept live *.davidluky.com hosts (13 answer), every wrangler.toml/hosting.json in
the workspace and Codex folders, and `gh repo list davidluky` against
`projects.ts`. Missing live sites: biolegis.davidluky.com (published today on
Cloudflare) and ciencias.davidluky.com; both added with 1200x675 captures of the
live home. updates.davidluky.com is The Room's updater endpoint, not a site.
Refreshed from live sources: DigiPets (Play lists 0.1.191, updated 2026-11-05,
"Atualização 199" notes), Mega Man X (34.48 % of X1 measured on the live site,
reviewed 2026-11-04), PosOp (clinic web app published and partner clinic account
created, per odonto-posop R23/R24), Alisson site (October texts, "O poeta
sangra"). `npm audit fix` (lockfile only) cleared two new high advisories
(undici, zod) that failed `audit:high`; `npm run verify` passed (72 tests, 13
moderate left).

## 2026-10-21 — alisson2, Terraria ClaudeBuilder and flash cards in the catalog

David noticed alisson2.davidluky.com was missing from the portfolio. Swept every
live *.davidluky.com host (all 11 answer; matheus redirects to its gate) and the
workspace projects against `projects.ts`: alisson2 was the only live site absent.
Added it as a public design preview (cover is a 1200x675 capture of the live
home), plus two internal projects not yet listed: Terraria ClaudeBuilder and
Vocabulary Flash Cards. Built from fresh origin/main in an isolated worktree;
`npm run verify` passed. The two local-only Codex entries below (2026-10-02 and
2026-09-12) were carried over from the stale primary checkout so it can be
fast-forwarded without losing them.

## 2026-10-02 — Portfolio reconciled and published from isolated main

- Refreshed EN/PT catalog claims for Matemática (281 audited lists and MMC/MDC animation), Mega Man X (cartridge-code translation and checklist limits), Vida (seven origins and decision stops), Alisson's writing archive, Frank's two stories and the Room Web release hold. Patched compatible dependencies; full verify passed 70 tests, build/validator and audit zero.
- The primary checkout is divergent and contains unrelated work. Used registered worktree `_codex_tmp/websites-20261002-hub`, branch `update/websites-20261002`, based on fresh origin/main; pushed `7a23b7f` to main. Cloudflare Workers Build `e314bf05-9370-452c-a3a8-f80f84fc76d3` succeeded. Live PT/EN desktop/mobile copy verified; Matheus still redirects anonymous visits to /entrar/.
- Primary checkout source/WIP was not merged or reset. These local canonical records point to the released worktree. [Verification log](../../_codex_tmp/websites-20261002/hub-verify.log), [public routes/assets](../../_codex_tmp/websites-20261002/final-live-check.json). Authentication/transaction flows were outside this public check.

## 2026-09-12 — Astra instruction optimization

Optimized agent instruction routing under the user-approved workspace audit. Canonical rules and task-specific references replace duplicate/bulky startup guidance; existing product safeguards and unrelated WIP are preserved. Instruction/skill/config validation passed; no product code, live service or release was exercised. [Workspace audit and receipts](../../_ops/docs/CODEX-ASTRA-AUDIT-2026-09-12.md).

## 2026-10-15 — Project catalog, stories and refreshed media

Prepared from published main `7a23b7f` in the existing isolated checkout,
preserving the original checkout's unrelated changes. Reconciled all 30 old
cards, added four projects, and introduced explicit access/release states,
six illustrated home highlights and bilingual DigiPets/The Room/PosOp stories.
Nine optimized images total 805,768 bytes. Generated covers are labelled as
promotional illustrations; actual DigiPets captures disclose synthetic demo
progress. The current privacy policy and Worker/access controls are preserved.

The public Google Play page now identifies DigiPets 0.1.150 (checked 15/10),
superseding the earlier pending-review note only for nominal public availability.
Build-code rollout and installed devices were not verified. The Room's new
campaign/market and PosOp's clinical pilot remain explicitly future work.

The release gate exposed an unpatched legacy lint dependency chain. Migrated
to the supported ESLint 10/Astro 3 accessibility presets and pinned Node 24.22.0
without weakening the rules. Fresh install and full `npm run verify` passed:
36 Astro files with zero diagnostics, zero lint warnings, 72 tests, 10 built
pages, site validation and zero audit findings. Desktop 1280x900 and phone
390x844 review passed in EN/PT, including filters, empty search, canonical/social
metadata, illustration captions, actual app gallery, menu and project anchor;
no horizontal overflow or console warnings/errors were observed.

Candidate evidence and publication readback are recorded once in the canonical
workspace execution receipt: `_ops/docs/websites-update-2026-10-15/EXECUTION.md`.
Editorial facts and media sources are maintained in
[the catalog guide](docs/CATALOG-EDITORIAL-GUIDE.md) and
[media record](docs/PROJECT-MEDIA.md). This entry records local readiness;
provider/live confirmation follows below.

Published source `e200e0660f546eb6bc0f4894c0eb307034fd2fb7` through Workers
Build `a104f589-aa53-491f-be2f-ac9f627f90d6`, completed successfully at
2026-10-15 20:58:38 UTC. Worker version `c5787dca-4896-4eba-b787-7eeaec48343e`
was deployed at 20:58:33 UTC. The known rollback version is
`6be07f09-8507-437c-997a-f57501e64e23`.

Public readback passed for six pages, 23 referenced assets and an unknown-route
404. HTML matches after removal of the observed Cloudflare analytics script
and its inserted newline, plus CRLF normalization. Binary assets match exactly;
the favicon's sole difference is CRLF versus LF. The first read briefly saw
mixed old/new assets during propagation; a later read passed without redeploy.
The live PT home and its six loaded images were also reviewed in the browser.

Anonymous Matheus pages and protected image still redirect to login with
private cache/noindex headers; the login and legacy redirect work. eBay rejects
OPTIONS with 405 and remains unavailable with 503: the three required bindings
were absent in the July record and are still absent in a names-only provider
read. This pre-existing integration limit was not changed by this release.
No login, notification, secret/config mutation or backend activation occurred.
The closing documentation changes no product source or generated assets.

## 2026-09-12 — The Room native v1.85 catalog release

Prepared in an isolated canonical main clone from `fc9039e`, preserving the
original checkout's unrelated WIP. Updated only the native The Room EN/PT copy
and current version metric. Native v1.85 is published at `6da39a1`; updater
workflow `34707957392` succeeded, and both public executable hashes plus
pre-login metadata were verified. Native receipts remain in that repository.

The final `npm run verify` passed: check/lint, 69 tests, seven-page build,
site validation and zero audit findings. Receipt: `maintainability-verify.log`.
Browser review covered EN/PT text, working language switch and the updated
card on desktop and 390x844 phone; there was no horizontal overflow.
Published source `c323280879fb42abd5d208bc9c21561572eac413`. Cloudflare Workers
Builds `736ac156-3d13-440a-b852-366adbd9d13a` succeeded at 2026-09-12 17:30:40 UTC.
Anonymous home, projects and DigiPets privacy pages returned HTTP 200 and
matched the build after removing one observed Cloudflare analytics injection.
All six referenced CSS/JS/image assets matched byte-for-byte, including the
bilingual catalog script. Receipt:
`_codex_tmp/maintainability-portfolio-live-release-20260912.json` in the parent
Alisson workspace. GitHub Actions remains disabled. The closing documentation
changes no published product files.

## 2026-08-07 campaign closeout

- Preserved the full Matheus/eBay/content/workflow WIP while completing the
  Astro 6.2.1 -> 7.2.0 migration from the live registry.
- Rejected the incompatible ESLint 10/plugin pairing and selected the supported
  ESLint 9 + `eslint-plugin-astro` 1.7 line. Frozen install then passed without
  peer or engine warnings.
- The first lint run found 45 errors. Mechanical `var` fixes and concrete Steam/
  tracker types reduced that to zero without a blanket rule suppression.
- Closed the missing-limiter decision fail-closed and added the 34th focused
  Worker test. Added skip navigation and tailored About/Gaming JSON-LD.
- Final gates: 31 Astro files/zero diagnostics, ESLint zero warnings, 61/61
  Vitest, seven routes built, validator passed, full audit zero.
- Desktop and 390x844 browser smokes covered every route with no overflow or
  broken images. No provider, live callback, deploy, commit, or push occurred.

## 2026-08-07 code/project review

- Preserved the existing Matheus, eBay, portfolio, workflow, and Worker WIP.
- Functional gate passed: Astro check clean, 60 tests passed, seven-page build
  passed, and site validation passed.
- Live high-severity audit found six advisories in Astro/transitives. The
  breaking Astro 7.2.x migration remains a release blocker; registry access was
  not reliable enough to produce a verified lockfile.
- No source fix, provider action, deployment, commit, or push was performed.
- Detailed findings: `docs/CODE_PROJECT_REVIEW_2026-08-07.md`.

## 2026-07-12 portfolio audit

### Context and protection

- Started clean on `main` at `64c5eaa`, three commits ahead of `origin/main`.
- Provider-native deployment safeguards later advanced the branch to
  `9a60ce8` while this audited batch remained preserved in the worktree.
- Audited the Astro/static site, Cloudflare Worker, Matheus gate, eBay deletion
  callback, CI/package gates, and the cross-project DigiPets privacy page.
- Preserved the generated `public/matheus/livro/` and
  `public/matheus/revista/` trees exactly. No secret, external account,
  provider callback, commit, push, or deployment was used.

### Findings and changes

- eBay POST and Matheus login bodies were unbounded. Added 256 KiB and 16 KiB
  streamed limits respectively, including early declared-length rejection.
- eBay OAuth/public-key fetches had no deadline and followed redirects. Added a
  ten-second timeout and redirect rejection.
- OAuth/public-key caches were not scoped to environment/API identity. Added
  environment/client and API-host cache keys.
- Unknown digest values silently fell back to SHA-1. Verification now accepts
  only supported SHA-1/SHA-256 metadata, requires matching key/header digests,
  and accepts documented ECDSA algorithm naming without loose fallback.
- Content-type checks used substring/prefix matching. They now compare the
  parsed media type exactly, and eBay JSON responses are explicitly no-store.
- The eBay POST path had no full signature regression. Added a generated P-256
  key/signature fixture: the original raw body returns `204`; a tampered body
  with the same signature returns `412`. Added size/media/digest/method tests.
- The public DigiPets policy still claimed data was used only for game progress,
  despite the shipped Friends/visits model. Updated EN/PT-BR collection, use,
  Firebase, and child-directed wording and locked the social disclosure with a
  regression test.

### Verification

- Baseline `npm run verify`: 37 tests, seven pages, validator and audit passed.
- Post-change Astro diagnostics: zero errors/warnings/hints.
- Five Vitest files / 47 tests pass.
- Seven-page production build and `npm run validate:site` pass.
- `npm ls --all`, full audit, and production-only audit pass with zero
  vulnerabilities.
- Wrangler 4.110.0 dry-run compiled the Worker and enumerated 961 static assets;
  no deployment occurred and the temporary output was removed.
- A focused local browser pass rendered the updated DigiPets disclosure in
  English and PT-BR and found no console warnings or errors.
- A 2026-07-17 production binding-name check found both Matheus bindings but
  none of the three required eBay bindings. Values were not accessed; restoring
  and live-testing those bindings remains an owner/provider action.
- Generated Matheus edition comparison and `git diff --check` pass (line-ending
  notices only).

### Remaining boundary

- Source changes are not live until an authorized push/deploy.
- Reconcile the corrected policy with Google Play Data safety and run an
  authorized eBay test notification after deployment.
- The shared Matheus gate still intentionally lacks an application rate limiter,
  logout, per-user identity, and per-user revocation. Treat provider-side rate
  limiting as an owner/account decision.

## 2026-06-02 session

### Context

- Project: `davidluky.com` — personal website. Astro 6 + Tailwind 4 (static output), deployed on Cloudflare Workers. A small Worker (`src/worker.ts`) serves static assets and implements the eBay Marketplace Account Deletion compliance endpoint.
- Scope: Worker handler correctness + security, build/lint/type health, documented Quality Gates, SEO/meta, a11y, docs. No deploy.
- Repo state at start: on `main`, up to date with `origin/main`, with a pre-existing unstaged change to `src/data/projects.ts` (adds 4 catalog entries). That change was authored by someone else and was left untouched.

### Observations

1. Read README, CLAUDE.md, deployment-guide, SESSION-HANDOFF, the Worker, Astro config, validate-site script, CI workflow, all pages/components/data files, global.css, `_headers`, `.gitleaks.toml`, `.gitignore`.
2. Quality Gates are documented and real: `npm run check` (astro check), `npm run build`, `npm run validate:site` (custom guard: internal links, JSON-LD presence, CSP directives, mojibake, hardcoded-eBay-token regression), `npm run audit:high`. `npm run verify` chains all four.
3. Node/npm: local Node v26.2.0, npm 11.13.0.

### Install friction (environment, not a repo bug at first glance)

- `npm ci` → FAILED. `better-sqlite3@12.9.0` (a devDependency) attempted a node-gyp native build; no Visual Studio on this machine + Node 26 has no prebuilt binary, so the build errored and npm rolled back the entire install (node_modules left empty). `astro` was therefore absent and `npm run check` could not run.
- Reproduced with `npm install` (same gyp abort).
- Worked around locally with `npm install --ignore-scripts` (387 packages) to get a usable toolchain. Confirmed root cause: a failed optional native build was aborting the whole install, and — separately — Rollup statically resolves the `import("better-sqlite3")` in `src/data/gaming.ts` at build time even though it is guarded by a runtime env check.

### Gate results (initial, with deps present via --ignore-scripts)

- `npm run check`: 21 files, 0 errors / 0 warnings / 0 hints.
- `npm run build`: 6 pages + sitemap, success.
- `npm run validate:site`: passed.
- `npm run audit:high`: found 0 vulnerabilities.
- Starting health: GREEN on all four documented gates.

### eBay endpoint security review (the load-bearing part)

Verified `src/worker.ts` against eBay's official specification (developer.ebay.com docs + community/reference implementations):

- GET challenge: SHA-256 of `challengeCode + verificationToken + endpointURL`, hex-encoded, returned as `{ "challengeResponse": "..." }`. CONFIRMED CORRECT.
  - Proved empirically: ran the worker's exact algorithm (concat + WebCrypto SHA-256 hex) against eBay's published test vector (challengeCode `6e90...dec3f`, token `EbayTestTokenForProductionKeys2025`, endpoint ngrok URL). Output `3b8ec5c9...2d2466` matched Node's reference `createHash` sequential-update implementation byte-for-byte (MATCH: true).
- POST notification:
  - Header `x-ebay-signature` is base64 JSON `{alg, kid, signature, digest}`. Worker parses + type-guards all four fields. CONFIRMED matches spec.
  - `alg` must be `ECDSA`; worker enforces `alg.toUpperCase() === "ECDSA"`. CONFIRMED.
  - Public key fetched from `GET {api}/commerce/notification/v1/public_key/{kid}` with a client-credentials OAuth bearer (scope `https://api.ebay.com/oauth/api_scope`). CONFIRMED endpoint + flow match spec. Sandbox host swap handled.
  - Public key returned as SPKI PEM; imported via `crypto.subtle.importKey("spki", …, {name:"ECDSA", namedCurve:"P-256"})`. eBay notification keys are P-256. CONFIRMED.
  - eBay signs the raw payload; worker verifies the ECDSA signature over the raw `request.text()` body (not a re-serialized object). CONFIRMED — avoids a common JSON-reserialization pitfall.
  - DER→raw r||s conversion present (`derEcdsaSignatureToRaw`) because WebCrypto expects raw 64-byte signatures while eBay sends DER. CONFIRMED correct for P-256.
  - Endpoint does NOT blindly 200: 503 if token unconfigured, 400 missing challenge_code / invalid JSON / bad payload shape, 412 missing/invalid/failed signature, 415 wrong content-type, 405 other methods, 204 only after signature verification passes. Authentication is real.
- Secret hygiene: all eBay credentials read only from `env.*`; no hardcoded literals in source or git history; no `.env`/secret files tracked; gitleaks rule + validate-site guard both present.

Conclusion: eBay endpoint is correct and genuinely authenticated. No security bug found. No code change made to the verification logic (changing correct security code without cause would add risk).

### Fixes applied

1. Optional native dependency portability + build resilience:
   - `package.json`: moved `better-sqlite3` from `devDependencies` to `optionalDependencies` (kept `@types/better-sqlite3` in devDependencies — pure TS, always installs). Rationale: it is a build-time-only data source, loaded by a dynamic import guarded by `GAME_LIBRARY_DB` (unset in CI and default dev). A failed native build should not abort install.
   - `astro.config.mjs`: added `vite.ssr.external` and `vite.build.rollupOptions.external` for `better-sqlite3` so the static build never tries to bundle/resolve the native module. Without this, removing the package made Rollup fail to resolve the dynamic import and the build emitted 0 pages.
   - Regenerated `package-lock.json` (`npm install`, no `--ignore-scripts`) — now exits 0 even when the optional native build fails, and `node_modules` is correctly populated (astro present).
2. SEO/meta + a11y (`src/layouts/Base.astro`): added `og:image:width` (1200), `og:image:height` (630), `og:image:alt`, and `twitter:image:alt`. Removed a stray double blank line in `<head>`.

### Verification after fixes

- `npm install` (no flags): exit 0, removed the 36 better-sqlite3 packages as optional, astro present.
- `npm run verify`: exit 0.
  - `check`: 0 errors / 0 warnings / 0 hints.
  - `build`: 6 page(s) built — WITHOUT better-sqlite3 installed.
  - `validate:site`: passed (also confirms the new OG meta has no mojibake and JSON-LD still present).
  - `audit:high`: 0 vulnerabilities.
- Confirmed `dist/` is purely static client assets: no `_worker.js`, and grep for `better-sqlite3` in `dist/` returns nothing — the externalized dep does not leak into the shipped artifact, so the deployed site/Worker are unaffected.
- Confirmed OG tags render in built HTML with a correct em-dash.

### Final state

- All four documented Quality Gates pass; `npm run verify` is green and now works on a fresh clone regardless of platform/Node (optional native dep no longer blocks install or build).
- eBay compliance endpoint reviewed and confirmed correct + secure; unchanged.
- Changed files: `package.json`, `package-lock.json`, `astro.config.mjs`, `src/layouts/Base.astro`. Pre-existing `src/data/projects.ts` working-tree change left untouched. No commit, no deploy.

## 2026-08-07 — Immutable gitleaks action

- Queried the upstream GitHub release and commit APIs for the immutable
  `gitleaks/gitleaks-action` v3.0.0 release. The resolved commit is
  `e0c47f4f8be36e29cdc102c57e68cb5cbf0e8d1e`; its `action.yml` declares the
  Node 24 runtime.
- Replaced the moving `@v2` workflow reference with that full commit SHA and
  retained `# v3.0.0` for human review.
- Extended `scripts/validate-site.mjs` so every third-party workflow action must
  use a lowercase 40-character commit SHA. Local and `docker://` actions remain
  intentionally exempt.
- Node 24 verification passed: Astro check reported 30 files with no
  diagnostics, Vitest passed 60/60 tests, the seven-page build completed, and
  the site validator accepted all six immutable action references.
- The fresh production audit remains release-blocking with seven high-severity
  advisories and recommends the breaking Astro 7.2.0 line; it was not suppressed
  or presented as green.
- GitHub Actions remains disabled and no workflow, provider, deploy, secret,
  commit, or push was invoked.
