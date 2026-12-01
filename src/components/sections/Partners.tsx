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
  // No verified CCT logo file yet: its name sits in the same tile instead.
  { name: 'CCT' },
];

/**
 * Every partner gets the same white tile at the same size, so logos that
 * arrive as transparent PNGs, white-backed JPGs, or no file at all still read
 * as one consistent row. Greyscale at rest, full colour on hover.
 */
export function Partners() {
  return (
    <section className="bg-brand-50 py-20" aria-labelledby="partners-heading">
      <Container size="wide">
        <h2 id="partners-heading" className="mb-10 text-center font-display text-lg font-semibold text-ink">
          Our partners
        </h2>
        <StaggerGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {partners.map((partner) => (
            <StaggerItem
              key={partner.name}
              variant={scaleItem}
              className="group flex h-28 items-center justify-center rounded-xl bg-white px-6 ring-1 ring-inset ring-ink/5"
            >
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-20 w-auto max-w-full object-contain opacity-80 grayscale transition-[filter,opacity] duration-200 ease-emil-out group-hover:opacity-100 group-hover:grayscale-0"
                />
              ) : (
                <span className="font-display text-3xl font-bold tracking-tight text-ink/60 transition-colors duration-200 ease-emil-out group-hover:text-ink">
                  {partner.name}
                </span>
              )}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
