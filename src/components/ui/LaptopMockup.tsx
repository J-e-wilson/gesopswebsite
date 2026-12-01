const bars = [38, 52, 46, 64, 58, 76, 70, 88];

/**
 * A crafted (not photographed) laptop frame showing a preview of the GESOPS
 * Member Portal dashboard — the hero's visual centerpiece. Built entirely in
 * HTML/CSS rather than a fabricated product photo, and abstracted (bars,
 * blocks, not literal copy) the way real product-preview mockups work.
 */
export function LaptopMockup() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Screen */}
      <div className="rounded-[20px] border border-gray-800 bg-ink p-2.5 shadow-2xl sm:rounded-[28px] sm:p-3.5">
        <div className="flex items-center justify-center pb-2 sm:pb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-gray-700" />
        </div>
        <div className="aspect-[16/10] overflow-hidden rounded-lg bg-white sm:rounded-xl">
          {/* Portal chrome */}
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-600 sm:h-3 sm:w-3" />
              <span className="font-display text-[10px] font-semibold tracking-tight text-ink sm:text-sm">GESOPS Member Portal</span>
            </div>
            <div className="hidden items-center gap-4 sm:flex">
              <span className="h-2 w-14 rounded-full bg-gray-100" />
              <span className="h-2 w-10 rounded-full bg-gray-100" />
              <span className="h-6 w-6 shrink-0 rounded-full bg-brand-100" />
            </div>
            <span className="h-5 w-5 shrink-0 rounded-full bg-brand-100 sm:hidden" />
          </div>

          <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3 sm:gap-4 sm:p-6">
            {/* Stat cards */}
            <div className="rounded-lg border border-gray-100 p-3 sm:rounded-xl sm:p-4">
              <span className="block h-1 w-8 rounded-full bg-brand-600" />
              <div className="mt-2 font-display text-lg font-bold text-ink sm:mt-3 sm:text-2xl">GHS 48,210</div>
              <div className="mt-1 text-[9px] text-gray-500 sm:text-xs">Contribution Balance</div>
            </div>
            <div className="rounded-lg border border-gray-100 p-3 sm:rounded-xl sm:p-4">
              <span className="block h-1 w-8 rounded-full bg-navy-700" />
              <div className="mt-2 font-display text-lg font-bold text-ink sm:mt-3 sm:text-2xl">Mar 2026</div>
              <div className="mt-1 text-[9px] text-gray-500 sm:text-xs">Next Statement</div>
            </div>
            <div className="rounded-lg border border-gray-100 p-3 sm:rounded-xl sm:p-4">
              <span className="block h-1 w-8 rounded-full bg-torch-600" />
              <div className="mt-2 font-display text-lg font-bold text-ink sm:mt-3 sm:text-2xl">12 yrs</div>
              <div className="mt-1 text-[9px] text-gray-500 sm:text-xs">To Retirement</div>
            </div>

            {/* Growth chart */}
            <div className="col-span-1 rounded-lg border border-gray-100 p-3 sm:col-span-3 sm:rounded-xl sm:p-5">
              <div className="mb-3 h-1.5 w-20 rounded-full bg-gray-100 sm:mb-4 sm:w-28" />
              <div className="flex h-16 items-end gap-1.5 sm:h-24 sm:gap-2.5">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-sm sm:rounded-t-md ${i === bars.length - 1 ? 'bg-brand-600' : 'bg-brand-100'}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Base / hinge */}
      <div className="mx-auto h-3 w-[86%] rounded-b-2xl bg-gradient-to-b from-gray-300 to-gray-400 sm:h-4" />
      <div className="mx-auto h-1.5 w-[92%] rounded-b-xl bg-gradient-to-b from-gray-200 to-gray-300 sm:h-2" />
    </div>
  );
}
