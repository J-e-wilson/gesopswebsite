# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Ghana Education Service (GES) teaching and administrative staff who are Tier-2 members of the GESOPS occupational pension scheme. They check contribution balances and statements, look up board/trustee/management information for transparency, read scheme news, and download official documents. Many members do not have reliable smartphone or data access, which is why USSD is a primary interaction channel, not a fallback.

Scoped deliberately to members only for this build — not optimizing today for NPRA (the regulator), partner bodies (GES/GNAT/NAGRAT), or prospective/future members as primary audiences.

## Product Purpose

GESOPS's official public website: informs GES staff about their mandatory Tier-2 pension scheme, offers self-service tools (USSD registration/balance check, a link to the external Member Portal login), and publishes regulatory/transparency documentation (board, management, past trustees, service providers, annual and member-engagement reports, fact sheets, forms).

Success means a member can find scheme information, register or check their balance via USSD without a smartphone, reach the Member Portal, or download an official document — without needing to contact support.

This build is intended as a full replacement of the live site at gespensions.com.gh, not a concept pitch.

## Positioning

GESOPS is not a competitive consumer product — it is the mandated, NPRA-regulated Tier-2 pension scheme for all Ghana Education Service staff under the Pensions Act, 2008 (Act 766). Its differentiator against a generic informational site is being the single verified source of scheme facts, official contact channels, and downloadable institutional records for members.

## Operating Context

Members are Ghana-based GES staff, a meaningful share of whom lack reliable smartphone/data access — USSD (`*733#`) is a first-class registration/balance-check path, built and treated with the same weight as the web experience, not a footnote. Members also use the site to download PDFs (annual reports, fact sheets, forms), check current board/trustee membership, read scheme news, and log into an external Member Portal (CRM) hosted separately at `gespensions.com.gh/crm`.

## Capabilities and Constraints

- React SPA with a real backend for eleven content types: the homepage Hero Banner (singleton), the homepage photo Carousel, Board, Management Team, Service Providers, District Representatives, Past Trustees, Annual Reports, Member Engagement Reports, News, and Forms are backed by a plain PHP + MySQL API (`api/`) and managed through a `/admin` panel — not hardcoded data files anymore. See `ADMIN.md` for setup and day-to-day use.
- Deploy target is cPanel shared hosting (confirmed) — the reason the backend is plain PHP + MySQL rather than a hosted BaaS: it's the stack cPanel runs natively, no external service account or Node runtime required in production. Locally, XAMPP supplies MySQL; PHP's own built-in server runs the API (`npm run api`), proxied through Vite in dev (`vite.config.ts`).
- Fact Sheets and Tools remain static data files (`src/data/factSheets.ts`, `tools.ts`) — out of the CMS's current scope.
- The Contact page support form saves real tickets (`api/tickets.php`, table `support_tickets`) with a stored reference number, rate-limited per connection and guarded by a honeypot. Staff work them from `/admin/tickets` (Open, In progress, Resolved). An optional `SUPPORT_NOTIFY_EMAIL` in `api/config.local.php` also emails each new ticket to an inbox.
- Member Portal login and USSD registration are the two functional member-facing self-service paths; both point to or rely on existing external systems rather than being rebuilt here. Note: the live gespensions.com.gh cPanel account's actual production databases (Member Portal/CRM, a WordPress export, a support-ticket system) were found sitting in the local XAMPP MySQL install during setup — confirmed unrelated to this CMS's content and deliberately not touched or integrated with; the CMS runs its own separate `gesops_cms` database.
- Admin access is a small, fixed set of named GESOPS staff accounts (PHP sessions, email/password via `password_hash`/`password_verify`), all with equal write access — no per-section permission split in this version. No public sign-up; accounts are created with `scripts/create-admin.php`.
- Content was seeded from the real, verified data previously hardcoded (`scripts/seed.php` reading `scripts/seed-data.json`); the CMS is additive on top of that, not a reset. Two content types keep their deliberate honest gaps as CMS defaults, editable going forward:
  - **District Representatives** — zones seeded with no representative assigned; the public page shows an "information being updated" fallback per zone until staff fill one in.
  - **Member Engagement Reports** — seeded without per-report file URLs (never confirmed on the live site); the public page falls back to the live listing page until staff attach a real file through the CMS.
- **Hero Banner and Homepage Carousel** were added to the CMS so the homepage's first impression — the headline, supporting copy, button labels, and the community photo grid — is editable by staff rather than fixed in code. Both were seeded with the exact copy/photos live on the site at the time, so nothing visually changes until an admin edits it. The Hero Banner's image is optional: left empty, the homepage keeps showing its original crafted (non-photographed) Member Portal preview graphic; staff can upload a real photo or GIF to replace it at any time. Both sections render "fallback-first" on the public site (a constant matching the seeded row, swapped for live data only once the CMS fetch resolves) so this above-the-fold content never shows a loading skeleton or blank flash.

## Brand Commitments

GESOPS name and crest logo. Tricolor palette sampled directly from the crest — `brand` green (ring / rising phoenix), `navy` (book/mortarboard/ribbon), `torch` purple (flame + gear, used sparingly as accent). System font stack only (`-apple-system`/`Segoe UI`/etc.) — no redistributed font files, no Apple trademarks. Apple HIG-influenced motion (spring physics, translucent glass materials) and Emil Kowalski–style interaction conventions (custom easing curves, origin-aware popovers, interruptible CSS transitions for touchable UI) are the established motion language for this build.

## Evidence on Hand

Real, verified data originally sourced by fetching the live site directly, now living in the CMS's MySQL database (seeded via `scripts/seed.php`, editable through `/admin`) rather than static files:

- Board, management team, past trustees, service providers — real names/roles.
- Annual reports, forms — real titles with verified `bfd_download` URLs.
- Fact sheets, tools (`src/data/factSheets.ts`, `tools.ts`) — real titles with verified URLs, still static (outside CMS scope).
- Member engagement reports — real titles/dates, but no confirmed per-item URLs (see Constraints).
- News articles — real titles/dates; bodies are empty by default (the live site's per-article content was never fetched) with `external_url` pointing at the live news listing until staff write real articles through the CMS.

District representative data does not exist anywhere on the live site and must not be fabricated — the CMS now makes it possible for GESOPS staff to add real data themselves, which is the intended path, not backfilling it here.

## Product Principles

1. Never fabricate institutional facts, named individuals, or document URLs. When real data isn't available, ship an honest, functional fallback (empty state, or a link to the live source) rather than inventing content.
2. USSD is a first-class channel, not an afterthought — a meaningful share of members won't have reliable smartphone or data access.
3. Every page treats the live gespensions.com.gh site as ground truth; this redesign changes presentation, not underlying facts.
4. WCAG 2.1 AA is a self-imposed quality bar, not an externally mandated one — but it is treated as non-negotiable for any shipped page regardless of that distinction.
5. Motion and visual polish serve trust and clarity for a regulated pension scheme — restrained and purposeful, always respecting `prefers-reduced-motion`, never decoration for its own sake.

## Accessibility & Inclusion

WCAG 2.1 AA targeted as the team's own best-practice bar — no external regulatory mandate confirmed. Verified throughout this build via Playwright + axe-core scroll-through scans (0 violations across all pages as of the last full pass). Reduced-motion and reduced-transparency alternatives are implemented for every animated or translucent surface.
