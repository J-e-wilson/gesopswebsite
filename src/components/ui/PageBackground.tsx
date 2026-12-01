/**
 * Ambient backdrop for the homepage — soft, low-opacity color washes in the
 * brand palette (crest green, deep civic blue, torch purple), sitting behind
 * every section so the page reads as one continuous surface instead of a
 * stack of flat white blocks. Static, not animated: per the site's own
 * restraint principle (motion serves trust and clarity, not decoration),
 * this is texture, not a distraction.
 *
 * Absolutely positioned (not fixed) so it stretches to the full height of
 * its relatively-positioned parent — the whole homepage's content, not just
 * one viewport — and scrolls with the page like any other layer.
 */
export function PageBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Each blob is aimed at a specific plain-background section further down
          the page (JourneySteps, TierExplainer, News) — the sections in
          between (PromiseGrid, Ussd, Partners) are intentionally opaque, so a
          blob landing there would just be hidden and wasted. Percentages are
          measured against the page's actual rendered height, so re-verify
          them (don't just eyeball it) after any change to section count,
          order, or height — re-measured after moving Partners up near
          TrustBar (now right after Partners, not last before the footer). */}
      <div className="absolute left-1/2 top-0 h-[44rem] w-[72rem] -translate-x-1/2 -translate-y-1/4 rounded-full bg-brand-100/50 blur-[150px]" />
      <div className="absolute right-0 top-[36%] h-[32rem] w-[32rem] translate-x-1/3 rounded-full bg-torch-100/40 blur-[130px]" />
      <div className="absolute left-0 top-[57%] h-[30rem] w-[30rem] -translate-x-1/3 rounded-full bg-navy-100/40 blur-[130px]" />
      <div className="absolute left-1/3 top-[85%] h-[26rem] w-[38rem] rounded-full bg-brand-100/40 blur-[140px]" />
    </div>
  );
}
