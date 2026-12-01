---
target: the homepage
total_score: 24
max_score: 32
na_heuristics: 7,9
p0_count: 0
p1_count: 1
target_identity: "file:C:\\Users\\jwilson\\Documents\\WEB_DEVS\\Gesops_Website\\src\\pages\\Home.tsx"
target_fingerprint: "sha256:e4eb37b2135bb4c7d66c775a6888fb7a5424c2f15f0928d793077e5f90c2a3bb"
target_path: "C:\\Users\\jwilson\\Documents\\WEB_DEVS\\Gesops_Website\\src\\pages\\Home.tsx"
timestamp: 2026-10-08T13-03-41Z
slug: src-pages-home-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3/4 | Fallback-first CMS data avoids blank/skeleton flashes on Hero and the photo grid. |
| 2 | Match Between System and Real World | 3/4 | Real Ghana photography and plain language land well; "Occupational Pension Scheme / Act 766" fires before any plain-English gloss. |
| 3 | User Control and Freedom | 3/4 | Mobile drawer is a real focus trap with Escape-to-close; no control gaps found. |
| 4 | Consistency and Standards | 3/4 | Fixed during this review: TrustBar's torch icon was rendered green while the book icon wrongly carried torch-purple. Still open: the hero headline's purple accent spans 3 words, overrunning DESIGN.md's "Torch Is Rare" rule. |
| 5 | Error Prevention | 3/4 | No forms/destructive actions on this page; dropdown hover/focus logic is sound. |
| 6 | Recognition Rather Than Recall | 3/4 | Persistent nav, `*733#` restated in giant numerals twice. |
| 7 | Flexibility and Efficiency | n/a | Marketing homepage, no power-user shortcuts apply. |
| 8 | Aesthetic and Minimalist Design | 3/4 | Fixed during this review: the photo grid below the hero had a large dead-whitespace block. Still open: PromiseGrid's 5 items break the page's own 4-item chunking pattern, and its heading is smaller than every sibling section's. |
| 9 | Error Recovery | n/a | No error-prone interactions live on the homepage itself. |
| 10 | Help and Documentation | 3/4 | Resources/Corporate dropdowns are one hover away in the header on this very page. |
| **Total** | | **24/32** | **Good (75%)** |

## Design Specificity Verdict

LLM assessment: Largely authored, not generic. Real Ghana photography, a crest-derived icon set, a Nokia-style feature-phone `*733#` mockup, and Act 766/NPRA language tie this unmistakably to GES/GESOPS. The one place specificity slipped was the hero headline's purple accent, reading as a generic accent-color habit rather than the system's own documented restraint.

Deterministic scan: Static CLI scan came back clean (`[]`) across all 10 homepage files. Browser-injected detector found ~37-41 anti-patterns per capture, mostly false positives: `undersized-ui-text`/`tiny-text` target text inside the crafted Nokia phone-mockup graphic (diegetic, not real UI); `ai-color-palette` partially real (the hero's purple scope) and partially correct restrained use (the crest's torch accent). The one non-false-positive: `low-contrast 1.0:1 - #ffffff on #ffffff`, a literal zero-contrast measurement worth a follow-up look.

## Overall Impression

The bones are genuinely good, not a templated institutional site. The two most visible problems were both regressions from earlier polish passes this session and are now fixed. What's left is mostly a content-discipline problem: the hero's accent phrase has crept to 3 words against the system's own 1-word rule, and PromiseGrid's 5 items and undersized heading undercut what should be the page's core trust statement.

## What's Working

- JourneySteps/TierExplainer/PromiseGrid execution: oversized outline numerals, hairline border-t-2 rules, brand/navy/torch sequencing match the "Civic Institution" system as documented.
- USSD section weight: the dark navy band, giant `*733#`, and the crafted Nokia-keypad mockup give the no-smartphone path equal visual authority to the Member Portal.
- Fallback-first data loading: Hero and the photo grid render real seeded content immediately, no skeleton/blank flash above the fold.

## Priority Issues

[P1] Torch Purple overruns the hero headline. Accent phrase spans "Ghana Education Service" (2-3 lines desktop, 3 mobile), against DESIGN.md's "Torch Is Rare Rule" and "One Primary Rule". Fix: shorten the CMS `headline_accent` field to one word. Suggested command: /impeccable typeset.

[P2] PromiseGrid: 5 items plus an undersized heading. Breaks the page's own 4-item chunking pattern; heading smaller than every sibling section's Display heading. Fix: cut to 4 promises or regroup; raise heading to Display size. Suggested command: /impeccable layout.

[P2] No differentiation between the two hero CTAs for a first-timer. "Register via USSD" and "Member Portal Login" sit as equal first steps. Fix: a one-line qualifier under the secondary CTA ("Already registered?"). Suggested command: /impeccable clarify.

[P3] Weak peak-end close. Partners (grayscale logos) is the homepage's final in-flow section before the footer, low-energy for a retirement-savings audience. Fix: move Partners up near TrustBar, close on News or a reassurance/contact strip instead. Suggested command: /impeccable layout.

[P3] Literal zero-contrast finding (#ffffff on #ffffff) flagged by the detector, likely transient/pre-animation state. Suggested command: /impeccable audit.

## Persona Red Flags

Jordan (first-timer): can click "Member Portal Login" first since nothing distinguishes it from "Register via USSD" as the new-member path, hitting a dead end on an external login built for existing members.

Casey (slow connection, mobile): the uploaded hero photo renders via a bare motion.img with no low-res placeholder/blur-up; on patchy data, Casey sees the dark overlay with floating text and no image for an indeterminate stretch.

Sam (screen reader): photo-grid captions are plain p tags with no figure/figcaption or aria-describedby link to their image; the association works only by DOM order.

## Minor Observations

- All three current News teaser items share the same "ANNOUNCEMENT" tag, so the built-in 3-color tag rotation shows no visible variation right now, a content-seeding detail.
- Partners row mixes photographed logos at inconsistent crops with a plain-text "CCT" fallback, defensible under the "never fabricate" principle but the visually roughest row on the page.
- Global :focus-visible ring (brand-green, 2px) is implemented in index.css, keyboard focus visibility is in good shape.

## Questions to Consider

1. DESIGN.md says Torch Purple appears "at most once or twice per screen", was the hero's 3-word purple accent ever checked against the system it's supposed to follow?
2. TierExplainer walks a visitor through three technical funding-source categories before they've even registered, is that first-visit homepage content, or reference material that belongs one click deeper?
3. If the homepage's job is trust-building for retirement savers, should the last impression before the footer really be a grayscale partner-logo wall rather than a closing reassurance or support prompt?
