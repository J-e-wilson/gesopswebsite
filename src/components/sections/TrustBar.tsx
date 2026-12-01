import { HandCoins } from '@phosphor-icons/react';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

/**
 * NPRA and GES use their actual seals (same source files as the Partners
 * strip) and the Member Portal uses the GESOPS crest, since each mark is the
 * body the claim is about. Benefit payment is GESOPS's own commitment, not a
 * third party's, so it gets a plain icon rather than a provider's logo (the
 * Service Providers page describes Apex as processing data, not paying).
 */
const items = [
  { title: 'NPRA Regulated', subtitle: 'Pensions Act, 2008 (Act 766)', logo: '/assets/images/partners/npra.png' },
  { title: 'GES-Wide Coverage', subtitle: 'Serving members nationwide', logo: '/assets/images/trustbar-ges-seal.png' },
  { title: 'Secure Member Portal', subtitle: 'Encrypted account access', logo: '/assets/images/gesops-logo.png' },
  { title: 'Prompt Benefit Payment', subtitle: 'Dedicated claims team', logo: null },
];

export function TrustBar() {
  return (
    <section>
      <Container size="wide" className="py-12">
        <StaggerGroup className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <StaggerItem key={item.title} className="flex items-start gap-4 border-t-2 border-ink pt-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-100 bg-white">
                {item.logo ? (
                  <img src={item.logo} alt="" className="h-full w-full object-cover" />
                ) : (
                  <HandCoins size={20} weight="bold" className="text-brand-700" aria-hidden="true" />
                )}
              </span>
              <div>
                <div className="font-display text-sm font-semibold text-ink">{item.title}</div>
                <div className="mt-1 text-sm text-gray-500">{item.subtitle}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
