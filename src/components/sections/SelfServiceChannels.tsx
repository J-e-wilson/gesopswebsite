import { useState } from 'react';
import { Monitor, DeviceMobile, WhatsappLogo, ArrowUpRight, Check } from '@phosphor-icons/react';
import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Container } from '../ui/Container';
import { MEMBER_PORTAL_URL } from '../../lib/nav';

/**
 * Three ways to self-serve without raising a ticket — shown before the
 * support form on the Contact page so a visitor who just needs a balance or
 * statement isn't funneled into a form first.
 */
const channels = [
  {
    key: 'portal',
    Icon: Monitor,
    tint: 'bg-brand-50 text-brand-700',
    title: 'Member Portal',
    description: 'Log in online to view your statement, contribution balance, and account details.',
    ctaLabel: 'Log In',
    href: MEMBER_PORTAL_URL,
    external: true,
  },
  {
    key: 'ussd',
    Icon: DeviceMobile,
    tint: 'bg-navy-50 text-navy-700',
    title: 'USSD',
    description: 'Dial *733# from any mobile phone to register, check your balance, or request a statement. No internet required.',
    ctaLabel: 'Dial *733#',
    href: 'tel:*733%23',
    external: false,
  },
  {
    key: 'whatsapp',
    Icon: WhatsappLogo,
    tint: 'bg-[#25D366]/10 text-[#1DA851]',
    title: 'WhatsApp',
    description: 'Chat with our assistant for quick answers and balance checks, right from WhatsApp.',
    ctaLabel: 'Chat Now',
    href: 'https://wa.me/233531008103',
    external: true,
  },
] as const;

export function SelfServiceChannels() {
  // A `tel:` link gives zero visible feedback on a device with no dialer —
  // most desktops. Copying the code alongside it means every visitor gets
  // *some* confirmation the click did something, phone or not.
  const [copied, setCopied] = useState(false);

  async function handleUssdClick() {
    try {
      await navigator.clipboard.writeText('*733#');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied/unavailable; the tel: link itself
      // still fires on devices that support it, so this is a quiet no-op.
    }
  }

  return (
    <section className="bg-white py-20 lg:py-28">
      <Container size="wide">
        <Reveal className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.018em] text-ink sm:text-4xl">Three ways to self-serve</h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">Most requests don&rsquo;t need a ticket — check your balance or reach us directly through any of these.</p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {channels.map((channel) => (
            <StaggerItem
              key={channel.key}
              className="group border-t-2 border-ink pt-6 text-center transition-colors duration-150 ease-emil-out hover:border-brand-600 active:border-brand-600 sm:text-left"
            >
              <span
                className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-150 ease-emil-out group-hover:scale-105 group-active:scale-95 sm:mx-0 ${channel.tint}`}
              >
                <channel.Icon size={20} weight="bold" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold leading-[1.2] tracking-[-0.012em] text-ink">{channel.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{channel.description}</p>
              <a
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noopener noreferrer' : undefined}
                onClick={channel.key === 'ussd' ? handleUssdClick : undefined}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 transition-[color,transform] duration-150 ease-emil-out hover:text-brand-800 active:scale-[0.97]"
              >
                {channel.key === 'ussd' && copied ? (
                  <>
                    Copied <Check size={14} weight="bold" />
                  </>
                ) : (
                  <>
                    {channel.ctaLabel}
                    <ArrowUpRight
                      size={14}
                      weight="bold"
                      className="transition-transform duration-150 ease-emil-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </>
                )}
              </a>
              {channel.key === 'ussd' && (
                <p role="status" aria-live="polite" className="mt-1 text-xs text-gray-500">
                  {copied ? 'Copied — dial this from your phone.' : null}
                </p>
              )}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
