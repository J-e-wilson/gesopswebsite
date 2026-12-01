import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';
import { scaleItem } from '../../lib/motion';

interface Partner {
  name: string;
  logo?: string;
}

const partners: Partner[] = [
  { name: 'NPRA', logo: '/assets/images/partners/npra.png' },
  { name: 'GES', logo: '/assets/images/partners/ges.jpg' },
  { name: 'GNAT', logo: '/assets/images/partners/gnat.jpg' },
  { name: 'NAGRAT', logo: '/assets/images/partners/nagrat.jpg' },
  { name: 'CCT' },
];

export function Partners() {
  return (
    <section className="bg-brand-50 py-20">
      <Container size="wide">
        <p className="mb-12 text-center font-mono text-xs uppercase tracking-[0.15em] text-ink/70">In partnership with</p>
        <StaggerGroup className="flex flex-wrap items-center justify-center gap-x-16 gap-y-10">
          {partners.map((partner) => (
            <StaggerItem key={partner.name} variant={scaleItem} className="group">
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-auto object-contain opacity-80 grayscale transition-[filter,opacity] duration-200 ease-emil-out group-hover:opacity-100 group-hover:grayscale-0"
                />
              ) : (
                <div className="font-display text-3xl font-bold text-ink/55">{partner.name}</div>
              )}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
