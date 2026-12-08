# Repository Guidelines — luthien-pbc-site

## Purpose

Public website for Luthien (Public Benefit Corporation). Marketing landing page, QA trial instructions, and future pages.

**Tech stack:** Plain HTML/CSS/JS. No build system. Deployed to Cloudflare Pages (primary; serves luthien.cc) and GitHub Pages (fallback origin) via `.github/workflows/deploy.yml`.

## Sibling Repos

- **luthien-proxy** (`LuthienResearch/luthien-proxy`): Luthien Proxy (Python).
- **luthien-org** (`LuthienResearch/luthien-org`): Private org docs, feedback synthesis, user interview notes. Landing page iteration history lives here.
- **luthien_site** (`LuthienResearch/luthien_site`): Jai's old Eleventy site. This repo now serves luthienresearch.org.
- **personal-site** (`scottwofford/personal-site`): Scott's personal site. Previous home of the landing page (landing_v8).

## Development Workflow

Same objective workflow as luthien-proxy:

1. Create/switch to feature branch
2. Update `dev/OBJECTIVE.md`
3. Make changes, commit frequently
4. Push to origin, open draft PR
5. When done: update `CHANGELOG.md`, clear `dev/OBJECTIVE.md` and `dev/NOTES.md`, mark PR ready

**Before merging to main:** run `bash scripts/dev_checks.sh` locally and confirm it passes. CI runs the same script on every push but is not enforced as a merge gate, so a manual check catches drift before it lands. (Past lapse: Dev Checks failed on 74 consecutive pushes to main between 2026-04-15 and 2026-05-08 because the Spanish pitch deck silently drifted and no one was running the script. See PR #176.)

## Editing Pages

- All pages are self-contained HTML with inline CSS/JS
- Images live in `site/assets/images/`
- Reference images with relative paths: `assets/images/filename.ext`
- Test locally by opening `site/index.html` in a browser

**The pitch deck (`site/pitch/`) is frozen:** it is the April 2026 Demo Day deck, kept as it was.

## Adding New Pages

1. Create `site/new-page/index.html` (directory + index.html for clean URLs)
2. **Follow the shared design system** — colors, fonts, layout patterns, and voice/tone are documented in `luthien-org/ui-fb-dev/design-system.md` (the cross-surface source of truth). For the in-repo Lumen branding specifics (palette hex codes, type scale, iconography), see `dev/lumentheme-branding-guideline.md`.
3. Link from the main nav if appropriate

## Deployment

- `.github/workflows/deploy.yml` deploys `site/` on push to `main` to two origins:
  - **Cloudflare Pages** (primary): serves `luthienresearch.org` (canonical: `rel=canonical` and OG tags point here since v12.21) and `luthien.cc` (mirror), honors `site/_redirects`. New pages use `https://luthienresearch.org/...` canonicals.
  - **GitHub Pages** (fallback origin): `luthienresearch.github.io/luthien-pbc-site/`.
- `main` is protected by the **`protect-main` ruleset**: no direct pushes, force-pushes or deletion; changes land through a PR with 1 approval. Repo admins can bypass. The deck PDF workflow (`deck-pdf.yml`) commits the regenerated `site/pitch.pdf` to the PR branch, not to `main`. Those commits end in a skip marker so they don't re-trigger checks. When squash-merging such a PR, write the squash message yourself: the default one copies every commit message, marker included, and the site then does not deploy (PR 229, Nov 30 2026).
- The `luthien.cc` custom domain lives in the **Cloudflare Pages dashboard**, not a repo `CNAME`. Do not add `site/CNAME`: it would make GitHub Pages also claim `luthien.cc` and conflict with Cloudflare.

## One PR = One Concern

Same rule as luthien-proxy: keep PRs focused. Bug fix? Separate PR. New page? Separate PR.

## Writing Voice (READ THIS BEFORE YOU WRITE ANY COPY)

The full voice/tone source of truth lives in `luthien-org/ui-fb-dev/design-system.md` (section: "Content credibility / No AI slop irony" and "Anti-Patterns"). Read it before writing any user-facing copy. The rules below are the non-negotiables Scott has called out most often:

**Do:**
- **Write complete sentences.** No fragments. "Devs install it on Monday." is not a sentence you would say to a person, so do not put it on a slide.
- **Substantiate every claim.** If you assert something, either cite a primary source (quote with attribution + link) or tie it to a number already shown on another slide. Vague framings like "whose whole pitch was 'built for developers'" read as filler and get cut in review.
- **Match the voice of the existing slides.** The Moat slide is the reference: real quote, real attribution, real date, followed by a complete sentence explaining why the fact matters. The Problem slides are the reference for data-driven prose (12 hours autonomous, 45-second increments, because of specific named risks).
- **Prefer named third-party sources** over your own synthesis. "According to SuperTokens' analysis" beats "the real reason Okta paid this is..."
- **Use straight quotes** `"like this"`, not curly `"like this"`. The design system explicitly flags curly quotes as AI-slop.

**Do not:**
- **No em dashes anywhere.** `&mdash;` and `—` are banned. Use a period, a semicolon, or parentheses. The design system calls this "AI slop irony" (R6, Quentin S3). This rule applies to new copy you are adding, even if you see em dashes in existing slides that have not been cleaned up yet.
- **No punchy one-liner closers** like "Devs install it on Monday. The CISO signs the contract on Friday." That is fabricated comedy, and the design system explicitly says "the real quotes ARE the humor, don't add AI-generated filler between them" (Round 4 lesson).
- **No editorialized framing you cannot cite.** "Okta paid this to buy what they couldn't build" is a synthesis I cannot attribute, so it is out. If the slide makes a claim, a reviewer should be able to click through to a source that makes the same claim in almost the same words.
- **No curly quotes, no AI-generated preamble, no fabricated UI, no fictional class names.**
- **No generic phrases** like "developer-first mindset" when a specific quote or metric exists.

**If you catch yourself writing a sentence that is more memorable than informative, delete it.** The slide should read like something an experienced operator would actually say out loud to another operator, not like a pitch-template Mad Lib.

*(Added 2026-04-11 after the Auth0 slide had to be rewritten three times to remove em dashes, curly quotes, a fabricated "couldn't build" framing, and a fabricated Monday/Friday closer.)*
