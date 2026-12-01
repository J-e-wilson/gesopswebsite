import { Phone, WhatsappLogo } from '@phosphor-icons/react';
import { Reveal } from '../ui/Reveal';
import { LinkButton } from '../ui/Button';
import { Container } from '../ui/Container';

interface HelpStripProps {
  title?: string;
  body?: string;
}

const SECONDARY_LINK =
  'inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 ease-emil-out hover:text-brand-700';

/**
 * Closing band for interior pages, so a page ends with a next step instead
 * of running straight into the footer. Every contact route here is a real,
 * published GESOPS channel (the same ones in the footer and on Contact).
 */
export function HelpStrip({
  title = 'Can’t find what you need?',
  body = 'Our support team can answer your question or point you to the right document.',
}: HelpStripProps) {
  return (
    <section className="border-t border-brand-600/10 bg-brand-50 py-14 lg:py-16">
      <Container size="table">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
            <p className="mt-3 leading-relaxed text-gray-700">{body}</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:shrink-0">
            <LinkButton href="/contact" size="lg">Contact Support</LinkButton>
            <div className="flex flex-col gap-2.5">
              <a href="tel:+233596921135" className={SECONDARY_LINK}>
                <Phone size={16} weight="bold" className="text-brand-700" aria-hidden="true" />
                059 692 1135
              </a>
              <a href="https://wa.me/233531008103" target="_blank" rel="noopener noreferrer" className={SECONDARY_LINK}>
                <WhatsappLogo size={16} weight="fill" className="text-brand-700" aria-hidden="true" />
                Message Afua on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
