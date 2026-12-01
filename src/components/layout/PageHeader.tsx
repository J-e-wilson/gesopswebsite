import type { ReactNode } from 'react';
import { Reveal } from '../ui/Reveal';
import { Container } from '../ui/Container';

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
}

/** Shared header band for interior (non-home) pages — keeps the same restraint as the homepage: no eyebrow, one clear heading, generous space. */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-16 sm:pt-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[24rem] w-[48rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-brand-200/30 blur-[110px]" aria-hidden="true" />
      <Container size="prose" className="text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>
          {description && <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-gray-600">{description}</p>}
        </Reveal>
      </Container>
    </section>
  );
}
