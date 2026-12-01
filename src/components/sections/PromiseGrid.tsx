import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

const RULES = ['border-brand-600', 'border-navy-700', 'border-torch-600', 'border-brand-600'];
const NUMBERS = ['text-brand-700', 'text-navy-700', 'text-torch-600', 'text-brand-700'];

const promises = [
  { title: 'Manage professionally', body: 'Your funds are managed by licensed professionals.' },
  { title: 'Pay promptly', body: 'Benefits are processed and paid without delay.' },
  { title: 'Simplify porting', body: 'Easily transfer benefits when you change employers.' },
  { title: 'Keep you informed and supported', body: 'Regular statements and reports, with friendly support whenever you need it.' },
];

export function PromiseGrid() {
  return (
    <section className="bg-brand-50 py-24">
      <Container size="wide">
        <Reveal className="mb-14 max-w-2xl">
          <h2 className="font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">The GESOPS Promise</h2>
        </Reveal>
        <StaggerGroup className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((item, i) => (
            <StaggerItem key={item.title} className={`border-t-2 pt-4 ${RULES[i]}`}>
              <span className={`font-mono text-xs ${NUMBERS[i]}`}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 font-display text-sm font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm text-ink/70">{item.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
