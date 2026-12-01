import { Reveal } from '../../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../../ui/StaggerGrid';
import { Container } from '../../ui/Container';

export function WhoWeAre() {
  return (
    <section className="bg-white pb-20 pt-14 lg:pb-28 lg:pt-16">
      <Container size="table">
        <Reveal className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-gray-700">
            The Ghana Education Service Occupational Pension Scheme (GESOPS) is a Tier-2 pension scheme registered and regulated by the National Pensions Regulatory Authority under the Pensions Act, 2008 (Act 766), as amended.
          </p>
        </Reveal>

        <StaggerGroup className="grid gap-10 sm:grid-cols-2 sm:divide-x sm:divide-gray-100">
          <StaggerItem className="border-t-2 border-brand-600 pt-5 sm:border-t-0 sm:pl-0 sm:pr-10">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-brand-700">Mission</span>
            <p className="mt-3 font-display text-xl font-semibold leading-snug text-ink">
              To pay benefits to members and their beneficiaries through prudent investment policies, stakeholder involvement and member satisfaction.
            </p>
          </StaggerItem>
          <StaggerItem className="border-t-2 border-navy-700 pt-5 sm:border-t-0 sm:pl-10">
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-navy-700">Vision</span>
            <p className="mt-3 font-display text-xl font-semibold leading-snug text-ink">
              To be the benchmark scheme for the payment of enhanced lump sum benefits.
            </p>
          </StaggerItem>
        </StaggerGroup>
      </Container>
    </section>
  );
}
