import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

const promises = [
  { title: 'Manage professionally', body: 'Your funds are managed by licensed professionals.' },
  { title: 'Pay promptly', body: 'Benefits are processed and paid without delay.' },
  { title: 'Simplify porting', body: 'Easily transfer benefits when you change employers.' },
  { title: 'Keep you informed and supported', body: 'Regular statements and reports, with friendly support whenever you need it.' },
];

/**
 * Deliberately not another four-up column grid: the homepage already has the
 * trust bar, the career journey and the USSD steps in that shape. The promise
 * reads as commitments, so it's set as a short ledger beside its heading:
 * each commitment a large statement with its detail alongside. No numbers,
 * because the four aren't steps in an order.
 */
export function PromiseGrid() {
  return (
    <section className="bg-brand-50 py-24 lg:py-28">
      <Container size="wide" className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">The GESOPS Promise</h2>
        </Reveal>
        <StaggerGroup className="divide-y divide-ink/10 border-t-2 border-ink">
          {promises.map((item) => (
            <StaggerItem key={item.title} className="grid gap-2 py-7 sm:grid-cols-[1fr_1fr] sm:items-baseline sm:gap-10">
              <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink">{item.title}</h3>
              <p className="leading-relaxed text-gray-700">{item.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
