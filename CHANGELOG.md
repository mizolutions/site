# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> Convention: every meaningful change lands here under `[Unreleased]` before (or
> with) its commit. Keep entries short — one line of _what_ + _why_. Cut a dated
> version section when the live site materially changes.

## [Unreleased]

### Added
- **The CV page is reachable from the rest of the site.** `/misael` and
  `/es/misael` had been live since 2026-06-23, but nothing visible linked to
  them from the home, the header or the footer: only JSON-LD and the reference
  block of one of the two published posts did. Added an "About" / "Sobre mí"
  item to the header nav, the same link in the footer (the header nav is hidden
  at 820px and below), and an `#about` section on the home, between the method
  and the newsletter, with a button to the CV page and another to the PDF.
  `ABOUT_ROUTE` and `CV_PDF_HREF` in `src/consts.ts` are the single source for
  both paths. The header tightens its spacing between 821px and 880px so that
  the five items of the Spanish nav stay on one line.
- **Links to posts that are not live yet are unwrapped in production.** Queued
  posts link to siblings that publish later (28 links in 12 posts). A rehype
  plugin (`src/utils/rehype-unpublished-links.mjs`) turns such a link into plain
  text in production builds; it comes back on the first rebuild after the
  target goes live. Dev is unaffected. Prepared on 2026-11-24, published now.
- **The newsletter starts from the first post.** No post had been emailed, so
  the two posts that have been live since June go out first, one per Monday
  (2026-12-14 and 2026-12-21), and the queued post follows on 2026-12-28. New
  optional `newsletterDate` in the post frontmatter: `/newsletter.xml` dates an
  item by the day its post is emailed and gives a re-issued post a `guid` of
  its own, because Buttondown ignores items dated before the feed was
  connected. The blog pages and the other two feeds keep the original dates.
- **C1 queued for Monday 2026-12-28.**
  `anything-not-in-iac-drifts` / `lo-que-no-esta-en-iac-deriva` set to `draft:false` + `pubDate: 2026-12-28` after
  a fact-check against the project record: the paper window was most of one day (not "days"), no order was placed
  on paper, the out-of-band scripts were kept for emergencies (not deleted), the link to an unpublished sibling now
  points to published posts, and the post no longer says the system is live.
  [BLOG_PLAN §9](docs/control/BLOG_PLAN.md) adds the pre-publication checklist and the findings for the rest of
  the queue.
- **Weekly publish automation — Phase 0 (foundation).** RSS feeds (`/rss.xml`
  EN, `/es/rss.xml` ES, and a bilingual `/newsletter.xml` that pairs each post's
  EN+ES versions by `pubDate` for Buttondown RSS-to-email). Centralized publish
  gate in `src/utils/posts.ts`: in prod a post is live only when `draft:false`
  **and** `pubDate <= build time`, so a scheduled rebuild reveals queued posts.
  GitHub Actions `weekly-publish.yml` (Monday cron → Vercel Deploy Hook, no-ops
  until the `VERCEL_DEPLOY_HOOK` secret is set). Optional `socialEN` frontmatter
  field for the future social automation. Dev (`npm run dev`) still shows all
  drafts/future posts for preview.
- **Governance layer (control tower).** Added `docs/control/` (CONTROL_TOWER,
  RAID, ROADMAP, NEXT_SESSION_PROMPT, README), `docs/adr/` (ADR-001..005 capturing
  decisions already made), `docs/worklog/`, and this CHANGELOG — mirroring the
  trading-system's discipline, right-sized for a landing site.
- **Full backlog tracked (S-01..S-19)** in [RAID §I](docs/control/RAID.md) +
  [ROADMAP](docs/control/ROADMAP.md): content (publish 1st post, real socials),
  SEO (OG image, analytics, ES 404), infra (www redirect, Hobby→Pro, blog
  subdomain), and governance (repo description/topics, LICENSE, account-id
  disclosure decision) items.

### Changed
- **Keepalive for the weekly rebuild.** GitHub disables scheduled workflows
  after 60 days without repository activity, which is how the rebuild stopped
  on 2026-09-07. `weekly-publish.yml` now re-enables itself through the API on
  every run (`actions: write`). Prepared on 2026-11-24, published now.
- **Queue dated on consecutive Mondays.** The 31 queued pairs follow BLOG_PLAN
  §5 from 2027-01-04 to 2027-08-02. Their placeholder dates were mostly
  Tuesdays, which a Monday rebuild would have published six days late. All of
  them are still `draft: true`.
- **Weekly rebuild re-enabled and moved to Monday 00:09 UTC** (was 05:09).
  GitHub had disabled the workflow on 2026-09-07 after 60 days without
  repository activity. With the 05:09 slot, ten runs started 3.1 h late on
  average and 6.4 h late at worst (11:31 UTC), 1.5 h before the 13:00 UTC
  newsletter send; with the same delay the new slot leaves 6.5 h. Deploy hook
  re-tested by hand on 2026-12-07: HTTP 201 and a completed Vercel build.
- **Trinitrade case study corrected after a post-closure audit (EN + ES).**
  Production ran plain PostgreSQL on RDS, not TimescaleDB: the migrations skip
  the hypertable setup when the extension is missing. No order was ever filled
  live, so the summary now says order submission against a live account. A new
  §7 lists the eight latent defects the audit found in the money path, unfixed.
  The same database correction lands in the topology diagram
  (`a1-aws-topology.svg`, label edited in place), the home case-study teaser and
  the featured-project line on `/misael`. Mirrors the corrected README of the
  public `mizolutions/trinitrade` repo. Three copy adjustments go with it: the
  case-study lead no longer says "correct", the hero stack chip reads
  PostgreSQL, and the home copy (meta description, hero, teaser) no longer
  calls the platform "live". RAID D-09; open follow-ups in S-24.
- **Contact address → `ping@mizolutions.com`** (was `hello@`), in `src/consts.ts`
  + `.env.example`; CTA and footer updated across EN/ES. Mailbox to be provisioned
  via **Zoho Mail Free** + Route53 DNS (S-20).
- **Honest footer + identity reality (S-02).** Verified `github.com/mizolutions`
  exists (the repo's org) and kept it + email in the footer; commented out the
  not-yet-created LinkedIn/X links in `src/consts.ts` so the site ships **no dead
  links**. Tracked the missing identities as S-20 (email DNS, **CTA blocker**),
  S-21 (LinkedIn), S-22 (X), S-23 (GitHub org profile polish).
- **Published the first blog post (S-01).** _"From storing logs to real
  observability"_ (EN) + _"De guardar logs a tener observabilidad de verdad"_ (ES)
  flipped from draft to live; build now emits 7 pages, `astro check` 0/0/0.
- **Repo public hygiene (S-07).** Set the GitHub repo description + 13 topics
  (astro, sre, reliability-engineering, devops, cloud, i18n, …) and pointed the
  homepage at `https://mizolutions.com` (was the Vercel preview URL).
- **Repository flipped to public** (build-in-public) at the operator's request.
  Recorded as RAID D-06; the now-public control docs reference the AWS account-id
  and Route53 zone-id (RAID R-07) — a conscious accept/redact decision is tracked
  as S-11. Fixed the README license section (was "Private").

### Fixed
- **The two published posts corrected after a fact-check against the project
  record (EN + ES).** _From storing logs to real observability_ now names the
  metrics and SLOs the system really had, drops a slippage alert that never
  existed, and says plainly that there was no distributed tracing. _I tried to
  find a trading edge — and failed seven times_ corrects four details: only
  two of the three defensive overlays reduced drawdown, the momentum GO was
  thin and lasted about two and a half days, the stop-rule was fixed before
  the fourth hypothesis, and the earnings-drift test used a price-jump proxy.
  Neither post says the system is live any more. Findings in
  [BLOG_PLAN §9](docs/control/BLOG_PLAN.md).
- **Language switch and `hreflang` on blog posts.** Both pointed to
  `/<other-lang>/blog/<same-slug>`, a 404, because the EN and ES versions of a
  post have different slugs. A post page now passes its translation's own path
  (the two versions are paired by `pubDate`, as `/newsletter.xml` already does).
  A post with no published translation gets no `hreflang` for that language and
  its switch goes to that language's home.

## [0.1.0] — 2026-06-16

Initial public landing, live on `https://mizolutions.com`.

### Added
- **Astro 5 static landing**, dark-mode, hand-written CSS design tokens, zero JS
  shipped by default.
- **Bilingual EN/ES** via Astro i18n (`/` English, `/es` Spanish); all copy
  centralized in `src/i18n/ui.ts`.
- **Sections:** Hero, Services (Cloud / SRE-Observability / IaC), Trinitrade case
  study (redacted SVG/CSS dashboard mocks), Methodology, Newsletter (Buttondown
  embed), Footer.
- **Blog** via Content Collections; first post _"From storing logs to real
  observability"_ (EN+ES) shipped as a draft.
- **SEO:** canonical + hreflang (en/es/x-default), Open Graph/Twitter tags,
  sitemap, `robots.txt`, typographic SVG favicon.
- **Security headers** via `vercel.json`: HSTS, strict CSP, `X-Frame-Options`,
  `nosniff`, `Referrer-Policy`, `Permissions-Policy`.

### Infrastructure
- **Repo** `mizolutions/site` (private), deployed on **Vercel** (static).
- **DNS:** `mizolutions.com` apex `A → 216.198.79.1` in the Route53 zone
  `Z062327723TCUEVA9TY8M` (production trading account, separate from `miz0.com`);
  zone kept in Route53, **not** delegated to Vercel. SSL auto-issued by Vercel.

### Positioning
- Consultancy-led (SRE / Cloud / IaC); Trinitrade framed strictly as a
  **reliability case study** — no P&L / performance claims.
- Cloud-general branding (no AWS-specific lock-in in the copy).
