import type { CSSProperties } from 'react';
import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';

const steps = [
  { n: '01', title: 'You join GES', body: "You're automatically enrolled as a Tier-2 member from your first day of service.", rule: 'border-brand-600', stroke: '#1b7a45' },
  { n: '02', title: 'You contribute monthly', body: 'A share of your salary is set aside automatically, every pay cycle, without any action from you.', rule: 'border-navy-700', stroke: '#1f3e60' },
  { n: '03', title: 'Your fund grows', body: 'Professional fund managers invest your contributions, and returns compound over your career.', rule: 'border-torch-600', stroke: '#622f92' },
  { n: '04', title: 'You retire secure', body: 'Your full benefit is paid promptly, with statements and support along the way.', rule: 'border-ink', stroke: '#10201a' },
];

export function JourneySteps() {
  return (
    <section className="relative overflow-hidden pb-28 pt-16 lg:pb-36 lg:pt-20">
      <div
        className="pointer-events-none absolute right-0 top-0 h-[30rem] w-[30rem] translate-x-1/3 -translate-y-1/3 rounded-full bg-brand-50 blur-[130px]"
        aria-hidden="true"
      />
      <Container size="wide">
        <Reveal className="mb-20 max-w-2xl">
          <h2 className="font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">Your career, growing into your retirement</h2>
          <p className="mt-5 text-lg text-gray-500">Every contribution you make today is invested and tracked, so it&rsquo;s ready when you need it most.</p>
        </Reveal>

        <StaggerGroup className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <StaggerItem key={step.n} className={`border-t-2 pt-5 ${step.rule}`}>
              <span
                className="text-stroke -ml-1 block font-display text-7xl font-bold leading-none opacity-30"
                style={{ '--stroke': step.stroke } as CSSProperties}
              >
                {step.n}
              </span>
              <h3 className="-mt-2 font-display text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{step.body}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
