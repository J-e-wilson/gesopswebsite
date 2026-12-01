---
target: the contact page
total_score: 18
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 2
target_identity: "file:C:\\Users\\jwilson\\Documents\\WEB_DEVS\\Gesops_Website\\src\\pages\\Contact.tsx"
target_fingerprint: "sha256:79f936bbd2c56dd8af35eecc0eda046d3638c3b32f809a95ef29a598674ee406"
target_path: "C:\\Users\\jwilson\\Documents\\WEB_DEVS\\Gesops_Website\\src\\pages\\Contact.tsx"
timestamp: 2026-10-01T15-37-57Z
slug: src-pages-contact-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2/4 | Form's submit morph (idle→spinner→check) is good, but the success swap has no `aria-live`, and `Dial *733#` is silently inert on desktop. |
| 2 | Match Between System and Real World | 3/4 | "Dial `*733#`," "Message Afua," ticket ref `GSP-XXXXXX` all match how members actually think about these channels. |
| 3 | User Control and Freedom | 2/4 | No way to edit/cancel mid-submit; "Submit another ticket" exists but no way back to correct a just-submitted one. |
| 4 | Consistency and Standards | 3/4 | DESIGN.md followed closely outside the hero, but one phone number appears in three different formats on one screen. |
| 5 | Error Prevention | 2/4 | Only `required` on Name/Message; no format validation anywhere, no inline field errors. |
| 6 | Recognition Rather Than Recall | 3/4 | Channel cards are self-contained; no cross-section memory burden. |
| 7 | Flexibility and Efficiency | n/a | No power-user path exists on a first-time contact surface — not a meaningful axis here. |
| 8 | Aesthetic and Minimalist Design | 2/4 | SelfServiceChannels/Support are clean; AfuaHero is visually busy — two message systems repeating the same three facts. |
| 9 | Error Recovery | 1/4 | Native-browser validation only; nothing GESOPS-branded or reassuring on a bad submit. |
| 10 | Help and Documentation | n/a | Appropriately absent for a contact/persuade surface — self-service cards substitute for docs. |
| **Total** | | **18/32** | **Acceptable (56%)** |

## Design Specificity Verdict

**LLM assessment**: Mostly earned, not generic — undermined by its own asset. The copy is specific ("Afua," GES staff, `*733#`, the real GESOPS Trust Building address), the crest tricolor is applied correctly (Torch Purple on "Afua" — exactly once, per DESIGN.md's Torch Is Rare rule), and the three-channel framing (Portal / USSD / WhatsApp) mirrors PRODUCT.md's USSD-first operating context. This isn't a templated hero+cards+form page in intent. But AfuaHero's execution undercuts that: a dark scrim over a marketing flyer with its own baked-in headline/CTA/phone number, topped by a second, independently designed headline/CTA/phone number saying nearly the same thing, reads as two design eras collided rather than one authored moment. SelfServiceChannels and Support, by contrast, feel genuinely authored — hairline `border-t-2` dividers, flat cards, correct color roles throughout.

**Deterministic scan**: The static CLI scan (`impeccable detect`) found zero issues across the four source files — expected, since several of the live findings below depend on runtime-rendered styles the static scanner can't see. The browser-injected detector found 5-6 issues on the live page:
- `low-contrast: 1.0:1 — #ffffff on #ffffff` — traced to the Ribbon badge (`bg-white/15` translucent panel, `text-white`). **Likely false positive**: the detector appears to read the declared `rgba(255,255,255,0.15)` background color without resolving it against the dark scrim/photo actually showing through the translucency. The rendered screenshot confirms the ribbon text is genuinely legible in practice.
- `ai-color-palette: Purple/violet neon text on dark background` — this is the Torch Purple "Afua" accent word. **False positive relative to this project's own system**: DESIGN.md explicitly sanctions Torch Purple as the crest's third color, reserved for exactly this use ("the occasional highlighted word in a headline"), not a generic AI-palette default.
- `ai-color-palette: Purple/violet gradient background` — no purple gradient exists in source (confirmed by reading Support.tsx and AfuaHero.tsx directly); most likely the detector's hue-binning misreading AfuaHero's dark ink scrim (`from-ink/80 via-ink/70 to-ink/90`) as purple-family, possibly skewed by the nearby torch-purple text. Treat as a probable false positive, not a confirmed one.
- `all-caps-body` / `hero-eyebrow-chip` — both describe the Ribbon's "GESOPS Contact · Available 24/7" eyebrow. This matches DESIGN.md's own documented Label role (mono, uppercase, 0.1em tracking) exactly, and the page uses only one eyebrow total — within DESIGN.md's "roughly one per three sections" budget. Not a real defect.
- `extreme-negative-tracking: letter-spacing: -0.05em — "Talk to our support team"` — **confirmed real**: Support.tsx's h2 uses Tailwind's `tracking-tighter` (-0.05em), notably tighter than DESIGN.md's documented Display (-0.02em) or Headline (-0.018em) tracking. A genuine, pre-existing deviation from the type system (not introduced this session), worth normalizing.
- `dark-glow: zero-offset box-shadow glow (#ffba00)` — appeared only in the post-scroll view. `#ffba00` (amber/gold) isn't in DESIGN.md's palette at all; DESIGN.md's documented focus state is a green glow. Likely a native browser focus-outline default landing on an unstyled element rather than a deliberate style — worth confirming which element had focus and bringing it onto the documented green focus-ring pattern.

No visual overlay was shown in a browser tab for you to inspect directly this run — injection succeeded and console findings were captured programmatically, but no `[Human]`-labeled tab was left open.

## Overall Impression

The page's bones are right — self-serve before ticket, correct color discipline, honest copy — but the Afua hero is fighting itself. Two independently designed message layers (the flyer's own baked text and the new overlay) stack on top of each other repeating "Afua / this number / 24/7" three times in one viewport, and on mobile that stack crops mid-word. The biggest opportunity is resolving that one section; everything below it already reads like a considered, system-following page.

## What's Working

- **Self-serve-before-form sequencing**: putting SelfServiceChannels ahead of the Support ticket form is the right product call — PRODUCT.md's USSD-first principle and a visitor's time are both respected before asking for a form fill.
- **The submit-button morph** (idle → spinner → check, blur-crossfade) is restrained, purposeful motion that matches DESIGN.md's "motion serves trust, never decoration" principle precisely.
- **Color discipline**: Torch Purple appears exactly once ("Afua"), Crest Green carries the primary CTA — the page follows its own system's named rules faithfully everywhere except the hero's borrowed asset.

## Priority Issues

**[P1] AfuaHero's duplicate messaging and mobile cropping is a real legibility problem, not just visual noise.**
*Why it matters*: The flyer's own "Send Hi," phone digits, and "available 24/7" sit directly behind the real CTA and headline, repeating the same three facts in different formatting. On mobile (390px), `object-cover` crops the flyer mid-word — fragments like "ching," "t chat," "e 24/7" bleed in at the edges, reading as broken rather than intentional to a quick-scrolling visitor.
*Fix*: Within the "use this exact image" constraint — crop/reposition the source so its text clusters sit in frame corners rather than center-weighted, strengthen the scrim specifically over the text-dense regions (a directional/radial scrim instead of uniform top-to-bottom), and state the phone number once in one consistent format instead of three.
*Suggested command*: `/impeccable layout` (hero composition) or `/impeccable quieter` (reduce the competing-message noise).

**[P1] The Support form has no real error handling.**
*Why it matters*: Only Name/Message carry `required`; nothing validates format, and a Staff ID field with no hint or check undermines its own purpose of routing a real ticket. A stress-tested empty or malformed submission gets only the browser's generic validation bubble — nothing in GESOPS's own voice.
*Fix*: Add inline, GESOPS-styled error text under each required field and a format hint for Staff ID.
*Suggested command*: `/impeccable clarify` (error copy) then `/impeccable harden` (validation + edge cases).

**[P2] No `aria-live` on the ticket success state.**
*Why it matters*: A screen-reader user who submits the form hears nothing when the DOM swaps from form to confirmation panel — they must re-discover the result by exploring the page.
*Fix*: Add `role="status" aria-live="polite"` to the success container.
*Suggested command*: `/impeccable audit` (accessibility pass).

**[P2] "Dial *733#" is a dead link on desktop.**
*Why it matters*: Clicking it does nothing visible on a non-telephony device — no toast, no "dial this from your phone" fallback copy — leaving a confused first-timer with zero feedback.
*Fix*: Either mark the action as mobile-only, or show a desktop-appropriate fallback (e.g. a copy-to-clipboard toast with "dial this from your phone").
*Suggested command*: `/impeccable clarify`.

**[P3] Three different phone-number formats on one page** (`0531008103` in the flyer, `053 100 8103` in the overlay caption, `+233531008103` in the `wa.me` href).
*Why it matters*: Small but real consistency lapse — a careful reader notices three spellings of one number in one viewport.
*Fix*: Normalize to a single display format; the href can stay in international format regardless.
*Suggested command*: `/impeccable polish`.

## Persona Red Flags

**Jordan (confused first-timer)**: Lands on AfuaHero and has to parse two overlapping "message us" prompts before finding the real button — the flyer's own fake "Send Hi" graphic sits visually above the actual "Message Afua" button, a plausible mis-tap target.

**Riley (deliberate stress tester)**: Submits the Support form empty — gets only the browser's default validation bubble, nothing reinforcing GESOPS's voice or reassuring about data handling; enters nonsense in Staff ID and it's silently accepted.

**Casey (distracted mobile user)**: Scrolls past AfuaHero quickly on a 390px screen and sees cropped flyer-text fragments that read as a rendering bug rather than a design choice.

**Sam (accessibility-dependent)**: The hero's `alt=""` is correctly silent (decorative, real content is the overlay text — good), but hears nothing when the form confirms submission; must re-explore the DOM to find out whether it worked.

## Minor Observations

- The scroll-reveal pattern (`Reveal`/`StaggerGroup`) means any no-JS, print, or fast-scrape view of the page shows large blank gaps between sections — fine for live browsing, worth knowing for anything that renders the page without real scroll events.
- Ribbon copy "GESOPS Contact · Available 24/7" duplicates "available 24/7" from the flyer background almost verbatim — redundant phrasing stacked twice in one viewport.
- Support's contact-info column (phone/email/address) has no icons while SelfServiceChannels does — a minor inconsistency in how contact info is signaled across two sections of the same page.

## Questions to Consider

1. If the flyer's own baked-in text already says everything the overlay says, does the overlay need to exist at all — or would a single, cropped, text-light hero image plus one clean headline serve better than two messaging layers?
2. Is `*733#` meaningfully actionable as a clickable link on a desktop-majority contact page, or is it purely a mobile affordance that should be marked as such?
3. Given this is a pension/claims context, is a client-side-simulated submission (PRODUCT.md's noted gap) acceptable to ship with zero error states, or should real validation land before real backend wiring does?
