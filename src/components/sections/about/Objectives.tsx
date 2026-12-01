import { Reveal } from '../../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../../ui/StaggerGrid';
import { Container } from '../../ui/Container';

const objectives = [
  { text: 'To take effective custody of member contributions.', tint: 'text-brand-700' },
  { text: 'To prudently invest scheme funds.', tint: 'text-navy-700' },
  { text: 'To provide relevant information on member contributions.', tint: 'text-torch-600' },
  { text: 'To promptly pay benefits to members.', tint: 'text-brand-700' },
  { text: 'To leverage technology to provide enhanced services to members.', tint: 'text-navy-700' },
];

export function Objectives() {
  return (
    <section className="bg-brand-50 py-20 lg:py-28">
      <Container size="list">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">What we&rsquo;re here to do</h2>
        </Reveal>

        <StaggerGroup className="divide-y divide-gray-200 border-t-2 border-ink">
          {objectives.map((objective, i) => (
            <StaggerItem key={objective.text} className="flex items-baseline gap-6 py-6">
              <span className={`font-mono text-sm ${objective.tint}`}>{String(i + 1).padStart(2, '0')}</span>
              <p className="font-display text-lg font-medium text-ink sm:text-xl">{objective.text}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
