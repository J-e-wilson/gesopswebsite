import { PageHeader } from '../components/layout/PageHeader';
import { WhoWeAre } from '../components/sections/about/WhoWeAre';
import { Objectives } from '../components/sections/about/Objectives';
import { StatsBand } from '../components/sections/about/StatsBand';
import { ChairmanMessage } from '../components/sections/about/ChairmanMessage';
import { Reveal } from '../components/ui/Reveal';
import { LinkButton } from '../components/ui/Button';
import { Container } from '../components/ui/Container';

export default function AboutUs() {
  return (
    <>
      <PageHeader
        title="About GESOPS"
        description="A Tier-2 pension scheme built on prudent investment, transparency, and a commitment to every GES member's future."
      />
      <WhoWeAre />
      <Objectives />
      <StatsBand />
      <ChairmanMessage />

      <section className="bg-brand-50 py-16">
        <Container size="prose" className="text-center">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">Curious what your benefit could look like?</h2>
            <p className="mt-3 text-gray-600">See how your Tier-2 contributions are built up over your career.</p>
            <div className="mt-7">
              <LinkButton href="/#calculator" size="lg">
                Understand Your Benefits
              </LinkButton>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
