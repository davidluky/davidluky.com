# Changelog

All notable changes to davidluky.com are documented here.

## [2026-12-04] — Dependency and security audit

### Security
- Astro 7.2.10 → 7.4.14, which closes four moderate advisories. The site is
  static and used none of the affected features, so visitors were not exposed.
  `npm audit` reports 0 vulnerabilities.

### Fixed
- The eBay deletion endpoint answered 500 to a JSON body of `null`. It now
  answers 4xx like any other invalid payload. Regression test in
  `tests/worker-ebay.test.ts`.

## [2026-09-23] — Matheus gate fix

### Security
- The Matheus Worker now refuses paths containing an encoded `/` or `\`
  (`%2f`, `%5c`) with a 400 before any gate decision. The open-path check ran on
  the still-encoded pathname while Assets decoded it afterwards, so an encoded
  separator under `/gate_assets/` could reach gated pages without a session.
  Regression test in `tests/worker-matheus.test.ts`.

## [2026-09-23] — Game tracker refresh

### Changed
- Regenerated `src/data/gameTracker.json` from `Video Jogos 2026.xlsx` with
  `scripts/generate-game-tracker.py`. The queue gains Ghosts 'n Goblins (1985,
  now the oldest entry), Marvel's Wolverine and Grand Theft Auto VI; Baldur's
  Gate 3 joins the finish-this-year list and shows as a 2026 target in the queue.
  Release dates and platforms were checked on 2026-09-23 (Wikipedia, PlayStation
  Blog, Rockstar Newswire). No game was newly finished since the 2026-08-17 refresh.

## [2026-09-12] — The Room native v1.85 catalog

### Changed
- Updated the English and Portuguese The Room catalog copy to describe the
  published v1.85 shutdown reliability improvements and contributor guides.
  Existing product scope, private repository visibility, the Web entry and
  the already-current Mega Man X links are preserved.

## [2026-09-10] — Mega Man X project site

### Added
- Linked Mega Man X Engine to `https://megaman.davidluky.com/` from the project
  catalog and its derived homepage/footer entries. English and Portuguese copy
  now point visitors to verified progress, the roadmap and contribution guidance.
  The game repository remains private, with source access by request.

### Fixed
- Refreshed the dependency lock within the existing package ranges to clear
  five audit findings. Astro, sharp, js-yaml and Vitest now use patched versions;
  package declarations, Worker configuration and privacy content are unchanged.

## [2026-09-08] — Painel da Vida catalog

### Changed
- Updated the English and Portuguese Painel da Vida descriptions for the
  seven origins, starting-age choice, more than 40 events, optional adult content,
  Venezuela hyperinflation mode, and mobile interface. Removed the obsolete fixed
  R$ 1,000 victory description because the goal now follows each origin's cost of living.

## [Unreleased] — 2026-09-02

### Changed
- Removed the excluded LessWrong profile from `src/data/socials.ts`, so it no longer appears in the homepage Online Presence grid or in the JSON-LD `sameAs` identity metadata. The now-unused `thinking` profile kind went with it.
- Dropped the obsolete `svgo` and `fast-uri` exact-pin overrides. Both dependencies already resolve to patched releases through their parents' own ranges (`astro` asks for `svgo@^4.0.1`, `ajv` for `fast-uri@^3.0.1`), so the pins no longer forced an upgrade — they only froze a version that could drift back into an advisory range, which is exactly what `fast-uri` pinned at `3.1.5` did.

### Added
- A documented profile-content boundary in `CLAUDE.md` and a `scripts/validate-site.mjs` check that fails the build if any generated page reintroduces LessWrong or GreaterWrong content.

## [Unreleased] — 2026-08-17

### Added
- `scripts/generate-game-tracker.py`, a dev-machine generator that rebuilds `src/data/gameTracker.json` from David's "Video Jogos" workbook. Nothing runs it at build or deploy time; the committed JSON stays the only source `/game-tracker` reads.
- `tests/game-tracker-data.test.ts`, validating the tracker JSON's internal consistency: summary counts against section arrays, a contiguous release-ordered play order, the 1..N finish priorities, and the forecast fields.
- A Forecast panel on `/game-tracker` showing the 2022-2025 finishing pace, the projected completion dates at that pace and at one game per month, and the total mapped acervo.

### Changed
- Refreshed `/game-tracker` from the revised 2026 workbook: 147 queue rows (128 backlog, 12 2026 targets, 7 in progress), 20 finish-this-year targets, 21 Pokemon-route games, and 34 history records across 2022-2026.
- The backlog donut now splits three ways (backlog / 2026 target / in progress) and the queue carries an In progress status pill.
- Status filter chips, decade chips, the year chart's columns, and its year-range badge all derive from the data instead of hardcoded lists.
- Backlog search is accent-insensitive, so "pokemon" matches "Pokémon", and the filter index is built once at startup instead of re-reading the DOM on every keystroke.

### Fixed
- In-progress rows no longer render dangling separators when a game has no release date or platform, and games tracked only on the "Terminar este ano" sheet now inherit their release date and platform list.
- Dropped page references to the retired `sourceText` field and to `whereToPlay` on finished-log rows, which do not carry it.

## [Unreleased] — 2026-07-05

### Added
- Real project preview images on `/projects` using optimized WebP assets in `public/projects/`, plus a reusable `ProjectImage.astro` component with fallback visuals for projects that do not have approved imagery.
- A clickable The Room Web preview in the homepage introduction.
- Optional `image`, `imageAlt`, and `imageAltPt` fields in `src/data/projects.ts` for bilingual accessible project screenshots.

### Changed
- Updated routine patch/minor frontend dependencies: `@astrojs/sitemap`, `@tailwindcss/vite`, and `tailwindcss`.

## [Unreleased] — 2026-05-14

### Changed
- Refreshed public-facing profile stats after a full site information audit: The Room now reports 15 games, TCG Arbitrage reports 82 tests, Steam profile data uses the 2009 account year, 1,348 public Steam games, 6,357h Dota 2, and 95 friends, and Tibia now reports level 628 with 236 achievement points.
- The Room Web route metric now says "40+ route modules" instead of a brittle exact "40 routes" count.
- `/gaming` now always shows a data freshness note when private API-backed gaming data falls back to a local snapshot.
- DigiPets privacy policy now reflects the current source more precisely: no analytics, advertising tracking, or crash-reporting SDKs are present.

### Fixed
- Removed stale no-JS fallback copy that still said Steam started in 2010.

## [Unreleased] — 2026-05-01

### Added
- **`stats.yearsCoding`**: Auto-computed years since 2014 (DD-012 pattern), used on the homepage "Years Coding" stat card.
- **`stats.codingStartYear`**: Source constant for the coding start year.
- **Lua** added to the About page tech stack (Languages category).
- **About link** in the footer under a new "Explore" column (was "Gaming" only).

### Changed
- **Homepage stat card**: Replaced "Gaming Platforms" (linked to /gaming) with **"Years Coding"** (linked to /about). Bilingual: EN "Years Coding" / PT "Anos Programando".
- **The Room achievements**: 239 → **249** in `stats.ts`.
- **Matemática Elementar**: "221 audited sets, 2,483 problems" → **"267 sets, 5,564 problems"** in description and metrics (EN + PT).
- **TCG Arbitrage**: "31 tests, 16 commands" → **"80 tests, 18 commands"** in description and metrics (EN + PT).
- **Game Library**: "8+ platforms" → **"10+ platforms"** in description and metrics (EN + PT). Description now lists Game Pass PC/Xbox split.
- **About page timeline**: 2014 entry now mentions coding alongside Tibia (EN + PT).
- **Footer**: "Gaming" column renamed to "Explore" with Gaming + About links. Shared i18n strings updated.

### Fixed
- 5 stale hardcoded stat values across project descriptions (FR-023).

## [Unreleased] — 2026-04-30

### Added
- **Cloudflare Worker eBay endpoint**: `/ebay/deletion` now handles eBay marketplace account deletion challenge and signed POST notifications.
- **Worker secret/env contract**: `EBAY_VERIFICATION_TOKEN`, `EBAY_CLIENT_ID`, `EBAY_CLIENT_SECRET`, `EBAY_ENDPOINT_URL`, and `EBAY_ENVIRONMENT`.
- **Rich project catalog**: projects now include typed status, visibility, year, featured flag, live/source URLs, and EN/PT metrics.
- **Featured projects section** on `/projects`, plus live-only JSON-LD structured data.
- **`scripts/validate-site.mjs`** guard for internal links, JSON-LD, CSP directives, mojibake, and hardcoded eBay token regressions.
- **CI quality job** for PRs and pushes: gitleaks, check, build, site validation, and high/critical npm audit.
- **Custom gitleaks rule** for quoted and unquoted eBay verification token assignments.

### Changed
- Refreshed the projects page with current work: Matemática Elementar dual-curriculum scope, TCG Arbitrage, DigiPets, Alisson site, Laptop Bootstrap, and updated Power Monitor as internal.
- Homepage project stat now says "Projects" instead of overclaiming "Active Projects".
- Live-site counts now derive only from public `liveUrl` values.
- Footer project links now derive from `liveProjects`.
- Language state helpers now centralize header/homepage toggle synchronization.
- Informational stat tiles now use `<details>/<summary>` disclosure semantics instead of fake button roles.
- Gaming data no longer falls back to a personal absolute Game Library DB path; local DB use requires `GAME_LIBRARY_DB`.
- npm dependencies updated and `yaml` overridden to `^2.8.3`; npm audit now reports 0 vulnerabilities.

### Fixed
- Removed hardcoded eBay verification token from source.
- Replaced blind eBay POST acknowledgement with signed notification validation.
- Fixed reduced-motion behavior so brand morph transitions are not exempted.
- Added locale metadata and JSON-LD structured data.
- Updated README, CLAUDE, developer guide, deployment guide, tech notes, design decisions, flight recorder, and session handoff for the new architecture.

## [Unreleased] — 2026-04-26

### Changed
- **MMX Trainer** (formerly Glimmering Falcon) — project name updated across all user-facing content: `projects.ts` display name, `about.astro` 2026 timeline entry (EN + PT-BR), and 3 prior CHANGELOG entries. Aligns with the rename in the mmx-trainer repo (GF-090 + GF-091).
- **Gemini Image Generator** (formerly Gemini Pixel Art Generator) — project name and description updated in `projects.ts`. The tool is general-purpose (any image type), not pixel-art-only. Aligned with the project's own README title.

## [Unreleased] — 2026-04-25

### Added
- **`src/data/stats.ts`** — Single source of truth for all hardcoded stats (The Room games/achievements, Steam hours, Tibia level, etc.). All pages now import from here instead of scattering magic numbers.
- **3 new projects**: Power Monitor, Matemática Elementar, SNES ROM Ripper — total 18 projects.
- **Full PT-BR translations for about page**: timeline entries and tech stack categories now translate when switching to Portuguese.
- **Footer links**: Power Monitor and Matemática added to Projects column.
- **Xbox gamerscore stats**: Xbox card on gaming page now shows 476 games + 75,268 gamerscore (real data from Xbox Live API).
- **Platform hours breakdown**: Total gaming hours (15,595) computed dynamically from Game Library DB grouped by platform (Steam 12,288h + Xbox 3,307h).
- **Flight recorder entries**: FR-011 through FR-018 documenting Xbox auth, ESM imports, safeStorage gotchas, and audit lessons.
- **`src/types/global.d.ts`** — Window interface augmentation for `__stats`, `__gaming`, `__about` bridge properties.
- **Header language toggle** — EN/PT switch in desktop nav and mobile menu (all pages).
- **Keyboard-accessible tooltips** — `tabindex="0"`, `role="button"`, `aria-label`, `:focus-within` CSS for achievements, live-sites, and hours tiles.
- **`docs/audit-2026-04-25.md`** — Full 32-issue audit report with root cause analysis and fixes.
- **CI/CD** via GitHub Actions (`.github/workflows/deploy.yml`): check → build → wrangler deploy on push to main.
- **Cloudflare Web Analytics** — unblocked auto-injected beacon by adding `static.cloudflareinsights.com` to CSP.
- **`<main>` landmark** in `Base.astro` for screen reader navigation.
- **Non-render-blocking Google Fonts** via `media="print" onload="this.media='all'"` swap pattern.

### Fixed
- **Location**: "Based in Brazil" → "Based in the US" across index + about pages (EN + PT).
- **The Room game count**: hardcoded 13 → dynamic `stats.theRoomGames` (14) across all pages.
- **Live Sites stat**: hardcoded "3" → computed from `projects.filter(p => p.link?.startsWith("http"))`, now links to /projects.
- **Projects page PT duplication**: eliminated 18-entry hardcoded `projectsPt` map — now reads `descriptionPt`/`tagPt` directly from `projects.ts`.
- **Gaming page stats**: all hardcoded numbers replaced with `stats.*` refs.
- **ESM module loading** (`gaming.ts`): `require("better-sqlite3")` → `await import("better-sqlite3")`. Astro runs ESM at build time; `require()` silently threw, causing the gaming page to always show fallback data instead of real DB data.
- **Xbox stats**: Replaced hardcoded `xboxTrackedGames: 5` / `xboxHoursPlayed: 59` with real data `xboxGames: 476` / `xboxGamerscore: "75,268"`.
- **XSS in applyI18n()**: Changed from `innerHTML` for all strings to `textContent` by default, `innerHTML` only via `data-i18n-html` opt-in.
- **CSP headers**: Added `base-uri 'self'; form-action 'self'` to Content-Security-Policy.
- **npm vulnerabilities**: Patched Astro + PostCSS CVEs via `npm audit fix`.
- **Heading hierarchy**: 9x `<h3>` → `<h2>` on gaming + about pages (WCAG 1.3.1).
- **Mobile menu a11y**: Added `aria-expanded` toggling, switched from inline styles to CSS class toggles.
- **Homepage SEO**: Added custom `<title>` and `<meta description>`.
- **DB query types**: All 6 better-sqlite3 query sites now have proper type assertions.
- **stats.ts all numbers**: Converted mixed string/number values to all numbers; formatting at template layer.
- **Gaming distribution labels**: Added PT-BR translations for 4 distribution categories.
- **404 HTML entity**: Added `data-i18n-html` for `&larr;` entity preservation.
- **Color contrast**: Bumped `text-text-3` from `#6a6458` → `#847a6c` (WCAG AA 4.5:1 compliance).
- **accent/70 contrast**: Bumped to `accent/80` on stat card label for WCAG compliance.
- **aria-label mismatch**: Tooltip tiles now include visible text in accessible name.
- **Render-blocking fonts**: Google Fonts now loaded non-blocking via `media="print" onload` swap.
- **CSP console errors**: Allowed Cloudflare analytics beacon in script-src and connect-src.
- **Lighthouse scores**: 98/94/92/100 → **99/100/100/100** (Performance/Accessibility/Best Practices/SEO).

### Removed
- **`public/stats-banner.svg`** — stale hardcoded stats, never updated.
- **5 dead stats values** from `stats.ts` (`steamGames`, `steamGamesPt`, `steamAchievements`, `totalHoursPlayed`, `totalHoursPlayedPt`).
- **Unused CSS** — `@keyframes fade-in` and `.animate-fade-in`.
- **`.pytest_cache/`** — stray artifact from another project.

### Removed
- **`/mmx-boss-animations` page** — unused debug page from MMX KB project.
- **8 `public/mmx-*` asset folders** — ~200+ boss animation GIFs, phase viewers, and debug assets (not part of the live site).

### Architecture
- Centralized all numeric stats into `src/data/stats.ts` (DD-011 pattern).
- `yearsGaming` auto-computes from current year, never goes stale.
- About page uses `define:vars` to pass server-side data to client-side i18n scripts.
- Projects page i18n reads translations directly from imported data (no duplication).
- Platform hours are now dynamic — queried from `game_stats` table by platform at build time. New platforms added to Game Library will auto-appear on the website.

## [Unreleased] — 2026-04-24

### Fixed
- **The Room** game count: 13 → 14 (Memory Match + Prank Call added in v1.69). Updated in `projects.ts` (EN + PT), `projects.astro` (PT map), and added raylib to tech stack.
- **MMX Trainer** PT-BR translation missing in `projects.astro` `projectsPt` map — added entry '13', shifted davidluky.com to '14'.
- `CLAUDE.md` project count: 12 → 15.

## [Unreleased] — 2026-04-20

### Added
- **MMX Trainer** project entry in `src/data/projects.ts`. Reinforcement learning agent for Mega Man X SNES via PBT, distributed across 5080 workstation + Xeon server; bilingual description and "AI Tooling" tag (shares color with Local IA / Gemini Image Generator).
- `about.astro`: **PyTorch** added to the Tools tech stack.
- `about.astro`: 2026 timeline entry extended to name MMX Trainer alongside Megaman X remake and Gemini sprite gen.

## [Unreleased] — 2026-04-17

### Added
- **`/mmx-phase4-weapons/`** viewer. Static HTML + JSON companion to the megaman-x Phase 4 P3 work: 10 SNES screenshots from `weapon_palette_probe.lua`, each decorated with CGRAM-row-9 colour swatches decoded from the capture's `.bin`. Sidebar table flags each SELECT-tap transition as clean / zero-change / scroll-event. Noindex; same dark aesthetic as `mmx-phase4-fall`.

## [1.0.0] — 2026-04-11

### Added
- **Homepage** with hero section, introduction, 2x2 stats grid, and EN/PT-BR language toggle
- **Projects page** with all 12 projects, category tags, tech badges, and full PT-BR translations
- **Gaming page** with real stats from Steam (1,337 games, 6,338h Dota 2), Tibia (Lvl 627 Elder Druid), Xbox, and Epic Games profiles
- **About page** with background, tech stack grid, timeline, and contact section
- **404 page** with bilingual support
- **Brand morph animation** — "David Luky" in blackletter (UnifrakturMaguntia) collapses to "DL" on scroll with gold glow
- **Bilingual support** — EN/PT-BR toggle on homepage, persisted via localStorage, shared nav/footer strings via `src/i18n/shared.ts`
- **OG image** — 1200x630 PNG generated via `@resvg/resvg-js` for Twitter/Discord/Slack compatibility
- **Mobile responsive** — all pages tested at 320px–1280px breakpoints
- **Cloudflare Workers deployment** — static site served from edge
- **Sitemap** — auto-generated via `@astrojs/sitemap`
- **CSP headers** — via `public/_headers`
- **Favicon** — SVG with "DL" monogram

### Architecture
- Astro 6.x static output — zero JavaScript shipped except scroll animation + language toggle
- Tailwind CSS 4.x via Vite plugin with custom Warm Dark theme
- TypeScript strict mode
- Shared project data in `src/data/projects.ts` — both homepage and projects page import from it
- Shared i18n strings in `src/i18n/shared.ts` — all pages import nav/footer translations

### Deployment
- Cloudflare Workers via `npx wrangler deploy`
- GitHub repo: github.com/davidluky/davidluky.com (public)
- Custom domain: davidluky.com
