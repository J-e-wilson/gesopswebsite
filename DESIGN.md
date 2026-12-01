---
name: GESOPS
description: Official site for the Ghana Education Service Occupational Pension Scheme — a Tier-2 pension scheme regulated by NPRA.
colors:
  crest-green: "#1b7a45"
  crest-green-interactive: "#166339"
  crest-green-tint: "#eef9f1"
  crest-green-deep: "#082418"
  deep-civic-blue: "#1f3e60"
  civic-blue-strong: "#152941"
  civic-blue-deep: "#0d1a2a"
  torch-purple: "#622f92"
  ink: "#10201a"
  paper: "#ffffff"
  neutral-muted: "#6b7280"
  neutral-border: "#e5e7eb"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.018em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Display\", \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0"
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.1em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  pill: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.crest-green-interactive}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.civic-blue-strong}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
---

# Design System: GESOPS

## Overview

**Creative North Star: "The Civic Institution"**

GESOPS reads as heraldic, official trust made visual — every color, icon, and structural device traces back to the crest itself (the green ring, the phoenix, the book, the mortarboard ribbon, the torch, the gear). This is calm and credible by design: an unhurried, government-grade site that never tips into bureaucratic clutter or, at the other extreme, startup gloss. It is built for people entrusting their retirement funds to a regulated institution, not for people being sold something.

Components are quiet and documentary. They recede so the real content — real board members, real financial figures, real document titles — stays the visual focus. The system deliberately avoids fabricating what it can't verify: where real data doesn't exist (district representatives, some report URLs), the design ships an honest empty state or a link to the source rather than an invented card that looks complete.

**Key Characteristics:**
- One system typeface for everything; hierarchy comes from weight, size, and leading, never a second font.
- Flat-by-default surfaces, separated by hairline rules instead of boxed, shadowed cards.
- A tricolor identity (green / navy / purple) sampled directly from the crest, not chosen freely.
- Motion that is restrained, physical, and always has a `prefers-reduced-motion` fallback — never decoration for its own sake.

## Colors

A tricolor identity drawn directly from the crest, applied with restraint — this is not a rotate-through-brand-colors system, it's one primary identity color doing most of the work, with the other two used sparingly and specifically.

### Primary
- **Crest Green** (#1b7a45): The institutional identity color — icons, focus rings, timeline markers, and the `border-t-2` accent rule most sections use to separate content. Sampled from the crest's outer ring and rising phoenix.
- **Crest Green (Interactive)** (#166339): A shade deeper than the identity green, used specifically where white text sits on a solid fill and needs AA contrast — primary button fills, link hover states (`hover:text-crest-green-interactive`) throughout nav, cards, and body copy.

### Secondary
- **Deep Civic Blue** (#1f3e60): The structural secondary — sampled from the crest's book, mortarboard, and ribbon. Used for the "regulated by NPRA" ribbon badge and as the background for the USSD explainer section, where its document/record character fits the content.

### Tertiary
- **Torch Purple** (#622f92): The scarce accent, sampled from the crest's flame and gear. Reserved for the third position in a three-item sequence, the occasional highlighted word in a headline, and small accent dots — never a background wash or a default button color.

### Neutral
- **Ink** (#10201a): Primary text color site-wide — a near-black with a green undertone rather than a true gray-black, keeping text quietly on-brand.
- **Paper** (#ffffff): The page background. The system is light by default; dark sections (Support, USSD, Footer) are the deliberate exception, not the norm.
- **Neutral Muted** (#6b7280): Secondary/supporting text — captions, metadata, body copy that isn't the primary read.
- **Neutral Border** (#e5e7eb): Hairline dividers and input borders.

### Named Rules
**The One Primary Rule.** Crest Green (and its interactive-contrast shade) carries the identity. Deep Civic Blue and Torch Purple are supporting and accent colors respectively — never swapped in as if they were interchangeable brand colors.

**The Torch Is Rare Rule.** Torch Purple appears at most once or twice per screen — a single accent word, a single dot in a sequence, a single icon tint. If it's covering more than a small fraction of any surface, it's being misused.

## Typography

**Display Font:** System stack (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif`)
**Body Font:** Same stack, Text optical size (`"SF Pro Text"` in place of `"SF Pro Display"`)
**Label/Mono Font:** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

**Character:** One typeface doing every job — renders real San Francisco on Apple devices (Text and Display optical sizes switch automatically), Segoe UI on Windows, Roboto on Android. Hierarchy is built entirely from weight, size, and letter-spacing/line-height pairing, plus a distinct monospace voice reserved for short, data-like labels.

### Hierarchy
- **Display** (700, `clamp(2.25rem, 5vw, 4.5rem)`, line-height 1.05, tracking -0.02em): Hero headline and homepage section headlines — the biggest statements on the page.
- **Headline** (700, `clamp(2rem, 4vw, 3rem)`, line-height 1.1, tracking -0.018em): Interior page titles (About Us, Board, resource libraries) — one clear heading per page, no eyebrow stacked above it.
- **Title** (600, 1.25rem, line-height 1.2, tracking -0.012em): Card and list-item titles — step names, person names, document titles.
- **Body** (400, 1rem, line-height 1.625): Paragraph copy, set in Neutral Muted or Ink depending on emphasis, informally capped around 65ch by its containing `max-w-xl`/`max-w-2xl` wrapper.
- **Label** (500, 0.75rem, tracking 0.1em, uppercase, mono): Eyebrows, tags, step numbers (`01`/`02`), section labels — always monospace, always uppercase, always brief.

### Named Rules
**The One Voice Rule.** Headings and body share a single system font family. Hierarchy comes from weight/size/leading, never a second typeface swapped in for "creative" contrast.

**The Mono Label Rule.** Monospace type is reserved for short, uppercase, data-like labels — tags, step numbers, eyebrows. It never carries body copy, and eyebrows are capped at roughly one per three sections so the mono voice stays a signal, not wallpaper.

## Layout

Every page container goes through one shared primitive, `<Container size="..." />` (`src/components/ui/Container.tsx`), which owns `mx-auto px-4 sm:px-6 lg:px-8` plus the width. Four explicit, content-driven tiers, and nothing hand-picks a `max-w-*` outside them:

- **`prose`** (`max-w-3xl`) — reading-width text: hero copy, page intros, the Chairman's Message, a timeline column.
- **`list`** (`max-w-4xl`) — a single-column list of rows: document libraries, the News list.
- **`table`** (`max-w-5xl`) — denser multi-column content: data tables, 2-column card/zone grids.
- **`wide`** (`max-w-7xl`) — multi-column grids (3+ columns) and the header/footer shell.

### Named Rules
**The One Container Rule.** No section hand-writes `mx-auto max-w-Nxl px-4 sm:px-6 lg:px-8`. It reaches for `Container` and picks the tier matching its actual content shape — narrower for a single reading column, wider for a multi-column grid — rather than defaulting to `wide` out of habit.

Grids are built with CSS Grid at explicit breakpoints (2/3/4/5-column responsive patterns), never flexbox percentage math. Section vertical rhythm runs on two registers: dense strips (trust badges, partner logos) sit at `py-12`–`py-16`; major content sections run `py-28` up to `py-36` at `lg`. Breakpoints follow Tailwind's stock scale (`sm` 640 / `md` 768 / `lg` 1024 / `xl` 1280).

The admin panel (`src/admin/`) is a deliberate exception — its own application shell (sidebar layout, dense form/table density) with different goals than the public marketing site, so it doesn't route through `Container`.

## Elevation & Depth

Flat by default. The system almost never reaches for `box-shadow` to separate content — structure comes from hairline `border-t-2` rules and solid background-color blocks (white / Crest Green Tint / Deep Civic Blue / Crest Green Deep) stacked section by section. Shadows are reserved for surfaces that are genuinely floating above the page: the sticky header once the page scrolls, dropdown and mobile-menu popovers, and the two device mockups (the hero laptop, the USSD phone) that stand in for real product photography.

### Shadow Vocabulary
- **Popover** (`shadow-lg`): Nav dropdown panels and the interior of floating menus.
- **Floating chrome** (`shadow-2xl`): The mobile menu drawer and both device mockups — surfaces meant to read as physically lifted off the page.
- **Scroll shadow** (custom, `0 8px 24px -16px rgba(16,32,26,0.25)`, tinted to Ink): Appears on the sticky header only after the page scrolls, replacing a permanent border.

### Named Rules
**The Earned Shadow Rule.** A shadow only appears on a surface that is literally floating above content — a popover, a drawer, the header once scrolled, a device mockup. A card sitting flush in the page flow stays flat and separated by a border, not a shadow.

## Shapes

Two radii, used consistently: **fully rounded** (`rounded-full`, pill/circle) for anything interactive or iconographic — buttons, avatars, badge dots, icon chips — and **soft-cornered** (`rounded-lg`/`rounded-xl`, 8–12px) for containers — cards, inputs, dropdown panels, mobile-menu items. Large photographic surfaces (the community photo grid) step up to `rounded-2xl` (16px). The two device mockups use a tighter custom radius (`20px`–`28px`) that reads more like hardware than a generic card.

Borders, not corners, do most of the structural work: a 2px solid rule (`border-t-2`, usually in Ink or a section's identity color) is the default way to separate list and grid items, used far more often than a bordered card container.

### Named Rules
**The Pill or Circle Rule.** Interactive and iconographic elements are either fully rounded or a soft 8–12px corner — nothing in between on those. A button, avatar, or badge with a "medium" radius is a mistake, not a variant.

## Components

### Buttons
- **Shape:** Fully pill (`rounded-full`, 9999px).
- **Primary:** Crest Green Interactive fill (#166339), white text, sized `px-4 py-2` (sm) / `px-5 py-3` (md) / `px-7 py-4` (lg).
- **Hover / Focus:** Signature interaction — a Civic Blue Strong (#152941) fill sweeps in from the left via `clip-path`, not a color fade, over 300ms. Active state scales to 0.97; disabled drops to 60% opacity and blocks pointer events.
- **Outline / Outline-Inverse / Ghost:** Outline is a 2px Ink border that fills solid Ink on hover; outline-inverse swaps to white/40 border for use on dark sections; ghost is text-only, going to Crest Green Interactive on hover.

### Cards / Containers
Mostly deliberately absent — see Elevation & Depth. Where a real container exists (the Support form card, dropdown panels, the mobile drawer), radius is `rounded-lg`/`rounded-xl`, background is Paper or a translucent white/80 with `backdrop-blur-xl` for floating panels, and shadow follows the Shadow Vocabulary above.

### Inputs / Fields
- **Style:** `rounded-lg` (8px), 1px Neutral Border, Paper background.
- **Focus:** Border shifts to a brighter green plus a soft 4px, 15%-opacity ring — a glow, not a heavy outline. No scale change: a field shouldn't move under the user's cursor while they're typing.

### Navigation
- **Typography:** Nav links, dropdown triggers, and the header phone number all share one dedicated size — 500 weight, 13px, normal case — one step below Body and distinct from Label's mono/uppercase treatment. This is a deliberate third text role for dense interface chrome, not a stray value.

Desktop nav sits in a translucent glass header (`bg-white/70`, `backdrop-blur-xl`, `backdrop-saturate-[1.8]`) that gains a tinted scroll shadow once the page scrolls, never a hard border. Dropdowns are origin-aware popovers — they scale in from the trigger's top-left corner, never from center or `scale(0)` — and open on hover or keyboard focus, closing on Escape or when focus/pointer leaves the group. Mobile navigation is a full-height right-side drawer that springs in with a touch of bounce and snaps out with none, built as a real focus trap (`Tab` wraps inside the panel, `Escape` restores focus to the button that opened it), with accordion sections for grouped links.

### Device Mockups (signature component)
Two crafted (never photographed) device frames — a laptop showing the Member Portal dashboard, and a feature-phone USSD screen — stand in for product photography that doesn't exist. Built entirely from HTML/CSS with abstracted content (bars, blocks, generic labels), keeping the site's "verified, not fabricated" principle visual as well as factual.

## Do's and Don'ts

### Do:
- **Do** keep one system font family for everything; build hierarchy from weight/size/leading alone.
- **Do** use `border-t-2` hairline dividers as the default way to separate list/grid items before reaching for a card-plus-shadow.
- **Do** reserve monospace type for short, uppercase labels, tags, and numbers — never body copy — and cap eyebrow usage to roughly one per three sections.
- **Do** respect `prefers-reduced-motion` and `prefers-reduced-transparency` on every animated or glass surface with a real static/opaque fallback, not just a shortened duration.
- **Do** ship an honest empty state, or a link to the live source, when real content isn't available — never a plausible-looking fabrication (see PRODUCT.md's data principles).

### Don't:
- **Don't** add a `box-shadow` to a surface that isn't literally floating above content — flat-by-default is the point, not a placeholder waiting for polish.
- **Don't** mix in a second typeface for emphasis — use italic or bold of the same display family instead.
- **Don't** reach for Torch Purple as a background wash or default accent — it's a scarce, specific color tied to the crest's torch, not a generic "third brand color."
- **Don't** use en/em dashes or a repeating three-equal-column layout in new sections — established copy and layout conventions across the existing pages.
