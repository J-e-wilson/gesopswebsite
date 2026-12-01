import { StaggerGroup, StaggerItem } from '../../ui/StaggerGrid';
import { Container } from '../../ui/Container';

const stats = [
  { value: '320,000+', label: 'Members served' },
  { value: '2016', label: 'Scheme established' },
  { value: 'Tier-2', label: 'NPRA-regulated under Act 766' },
  { value: '5% of 18.5%', label: 'Monthly SSNIT contribution allocated to GESOPS' },
];

export function StatsBand() {
  return (
    <section className="bg-navy-950 py-16 lg:py-20">
      <Container size="wide">
        <StaggerGroup className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center lg:text-left">
              <div className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{stat.value}</div>
              <div className="mt-2 text-sm text-navy-300">{stat.label}</div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
