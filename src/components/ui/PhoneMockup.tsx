/**
 * A crafted (not photographed) phone frame — the site's signature way of
 * standing in for product screenshots that don't exist (see also
 * LaptopMockup).
 *
 * TODO: replace this crafted preview (here and in LaptopMockup) with real
 * product screenshots once available — placeholder until then.
 */
export function PhoneMockup({ className = 'w-full max-w-[220px]' }: { className?: string }) {
  return (
    <div className={className}>
      <div className="rounded-[28px] border border-gray-800 bg-ink p-1.5 shadow-2xl sm:rounded-[36px] sm:p-2">
        {/* Notch */}
        <div className="flex items-center justify-center pb-1.5 sm:pb-2">
          <span className="h-1 w-8 rounded-full bg-gray-700 sm:h-1.5 sm:w-10" />
        </div>
        <div className="aspect-[9/18.5] overflow-hidden rounded-[20px] bg-white sm:rounded-[26px]">
          {/* Portal chrome */}
          <div className="flex items-center gap-1.5 border-b border-gray-100 px-3 py-2.5 sm:px-4 sm:py-3">
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand-600" />
            <span className="font-display text-[9px] font-semibold tracking-tight text-ink sm:text-[10px]">GESOPS Member Portal</span>
          </div>

          <div className="space-y-2.5 p-3 sm:space-y-3 sm:p-4">
            <div className="rounded-lg border border-gray-100 p-2.5 sm:p-3">
              <span className="block h-1 w-6 rounded-full bg-brand-600" />
              <div className="mt-1.5 font-display text-sm font-bold text-ink sm:text-base">GHS 48,210</div>
              <div className="mt-0.5 text-[9px] text-gray-500">Contribution Balance</div>
            </div>
            <div className="rounded-lg border border-gray-100 p-2.5 sm:p-3">
              <span className="block h-1 w-6 rounded-full bg-navy-700" />
              <div className="mt-1.5 font-display text-sm font-bold text-ink sm:text-base">Mar 2026</div>
              <div className="mt-0.5 text-[9px] text-gray-500">Next Statement</div>
            </div>

            {/* Growth chart, condensed */}
            <div className="rounded-lg border border-gray-100 p-2.5 sm:p-3">
              <div className="mb-2 h-1 w-12 rounded-full bg-gray-100" />
              <div className="flex h-8 items-end gap-1 sm:h-10">
                {[46, 58, 70, 88].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm ${i === 3 ? 'bg-brand-600' : 'bg-brand-100'}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Home indicator */}
        <div className="flex items-center justify-center pt-1.5 sm:pt-2">
          <span className="h-0.5 w-8 rounded-full bg-gray-700 sm:w-10" />
        </div>
      </div>
    </div>
  );
}
