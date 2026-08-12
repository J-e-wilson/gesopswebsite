import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';

const sources = [
  { tag: 'TPFA', title: 'Temporary Pension Fund Account', body: '5% contributions made on your behalf from 1 January 2010 to 31 August 2016.', rule: 'border-torch-600', tint: 'text-torch-600' },
  { tag: 'ONGOING', title: 'Regular Monthly Contributions', body: 'Funds contributed and managed from September 2016 to date.', rule: 'border-brand-600', tint: 'text-brand-700' },
  { tag: 'HISTORICAL', title: 'Past Credits', body: 'Contributions from your first date of employment through December 2009.', rule: 'border-navy-700', tint: 'text-navy-700' },
];

export function TierExplainer() {
  return (
    <section id="calculator" className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-16 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-brand-700">[ Understand Your Benefits ]</span>
          <h2 className="mt-4 font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">Where your retirement benefits come from</h2>
          <p className="mt-5 text-lg text-gray-500">Your Tier-2 pension is built from three sources.</p>
        </Reveal>

        <StaggerGroup className="grid gap-x-10 gap-y-12 md:grid-cols-3">
          {sources.map((source) => (
            <StaggerItem key={source.tag} className={`border-t-2 pt-6 ${source.rule}`}>
              <div className={`font-mono text-xs uppercase tracking-[0.1em] ${source.tint}`}>{source.tag}</div>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">{source.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{source.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
