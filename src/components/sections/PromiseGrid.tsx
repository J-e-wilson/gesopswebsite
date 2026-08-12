import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';

const RULES = ['border-brand-600', 'border-navy-700', 'border-torch-600', 'border-brand-600', 'border-navy-700'];
const NUMBERS = ['text-brand-700', 'text-navy-700', 'text-torch-600', 'text-brand-700', 'text-navy-700'];

const promises = [
  { title: 'Manage professionally', body: 'Your funds are managed by licensed professionals.' },
  { title: 'Pay promptly', body: 'Benefits are processed and paid without delay.' },
  { title: 'Simplify porting', body: 'Easily transfer benefits when you change employers.' },
  { title: 'Regular updates', body: 'Stay informed with regular statements and reports.' },
  { title: 'Customer service', body: 'Friendly, responsive support whenever you need it.' },
];

export function PromiseGrid() {
  return (
    <section className="bg-brand-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-brand-700">[ Our Commitment ]</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">The GESOPS Promise</h2>
        </Reveal>
        <StaggerGroup className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {promises.map((item, i) => (
            <StaggerItem key={item.title} className={`border-t-2 pt-4 ${RULES[i]}`}>
              <span className={`font-mono text-xs ${NUMBERS[i]}`}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 font-display text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">{item.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
