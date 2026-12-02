import { Reveal } from '../../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../../ui/StaggerGrid';
import { Container } from '../../ui/Container';

// Not a sequence, so no step numbers: each objective stands on its own.
const objectives = [
  'To take effective custody of member contributions.',
  'To prudently invest scheme funds.',
  'To provide relevant information on member contributions.',
  'To promptly pay benefits to members.',
  'To leverage technology to provide enhanced services to members.',
];

export function Objectives() {
  return (
    <section className="bg-brand-50 py-20 lg:py-28">
      <Container size="list">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">What we&rsquo;re here to do</h2>
        </Reveal>

        <StaggerGroup className="divide-y divide-gray-200 border-t-2 border-ink">
          {objectives.map((objective) => (
            <StaggerItem key={objective} className="py-6">
              <p className="font-display text-lg font-medium text-ink sm:text-xl">{objective}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
