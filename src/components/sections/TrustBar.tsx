import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

/**
 * Every badge now carries a real mark instead of a generic icon: NPRA and
 * GES use their actual seals (same source files as the Partners strip); the
 * Member Portal is GESOPS's own product, so it uses the GESOPS crest; and
 * benefit payments are processed by Apex Trustee Limited, GESOPS's real
 * Administrator (see the Service Providers page), so that badge uses Apex's
 * actual logo rather than an abstract icon standing in for "payment."
 */
const items = [
  { title: 'NPRA Regulated', subtitle: 'Pensions Act, 2008 (Act 766)', logo: '/assets/images/partners/npra.png' },
  { title: 'GES-Wide Coverage', subtitle: 'Serving members nationwide', logo: '/assets/images/trustbar-ges-seal.png' },
  { title: 'Secure Member Portal', subtitle: 'Encrypted account access', logo: '/assets/images/gesops-logo.png' },
  { title: 'Prompt Benefit Payment', subtitle: 'Dedicated claims team', logo: '/assets/images/providers/apex-trustee.png' },
] as const;

export function TrustBar() {
  return (
    <section>
      <Container size="wide" className="py-12">
        <StaggerGroup className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <StaggerItem key={item.title} className="flex items-start gap-4 border-t-2 border-ink pt-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-100 bg-white">
                <img src={item.logo} alt="" className="h-full w-full object-cover" />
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
