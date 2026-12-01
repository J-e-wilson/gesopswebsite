import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FacebookLogo, YoutubeLogo, MapPin, Phone, EnvelopeSimple } from '@phosphor-icons/react';
import { LegalModal } from '../legal/LegalModal';
import { Container } from '../ui/Container';
import { termsOfUse, privacyPolicy } from '../../data/legalContent';
import { corporateLinks, resourceLinks, mediaLinks } from '../../lib/nav';
import type { NavLink } from '../../lib/nav';

const linkClasses = 'transition-colors duration-150 ease-emil-out hover:text-white';

/** Driven by the same corporateLinks/resourceLinks the header's own dropdowns
 * use — one source of truth, so the footer can never drift out of sync with
 * what's actually in the nav (it previously hand-duplicated a stale, partial
 * copy of both lists, including a dead "National Pensions Act" label for
 * what the header correctly calls "Tools"). */
function FooterLinkList({ title, items }: { title: string; items: NavLink[] }) {
  return (
    <div>
      <h2 className="mb-4 font-display text-sm font-semibold text-white">{title}</h2>
      <ul className="space-y-2.5 text-sm">
        {items.map((item) => (
          <li key={item.label}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClasses}>
                {item.label}
              </a>
            ) : (
              <Link to={item.href} className={linkClasses}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const [openKey, setOpenKey] = useState<'terms' | 'privacy' | null>(null);
  // Keeps the last-open doc rendered during the close animation instead of
  // swapping to null mid-fade, which would blank the content before it exits.
  const [displayedDoc, setDisplayedDoc] = useState(termsOfUse);
  useEffect(() => {
    if (openKey) setDisplayedDoc(openKey === 'terms' ? termsOfUse : privacyPolicy);
  }, [openKey]);

  // Real, verified destinations only — same URLs the header's own Media
  // dropdown links to. No Instagram: unlike Facebook/YouTube, it was never
  // confirmed, so the old placeholder icon pointed nowhere ("#").
  const facebook = mediaLinks.find((l) => l.label === 'Gallery');
  const youtube = mediaLinks.find((l) => l.label === 'Videos');

  return (
    <footer className="bg-brand-950 text-brand-200">
      {/* Full tricolor identity, otherwise absent from the site — a thin closing note, not a loud banner. */}
      <div className="h-[3px] bg-gradient-to-r from-brand-500 via-navy-500 to-torch-500" aria-hidden="true" />
      <Container size="wide" className="grid gap-10 py-20 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src="/assets/images/gesops-logo.png" alt="GESOPS - GES Occupational Pension Scheme" className="h-14 w-14 shrink-0 rounded-full bg-white object-cover" loading="lazy" />
            <span className="font-display text-lg font-bold text-white">GESOPS Trust</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-300">
            The Ghana Education Service Occupational Pension Scheme is a Tier-2 pension scheme registered and regulated by the National Pensions Regulatory Authority under the Pensions Act, 2008 (Act 766), as amended.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {facebook && (
              <a
                href={facebook.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors duration-150 ease-emil-out hover:bg-brand-600 hover:text-white"
                aria-label="GESOPS on Facebook"
              >
                <FacebookLogo size={17} weight="fill" />
              </a>
            )}
            {youtube && (
              <a
                href={youtube.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors duration-150 ease-emil-out hover:bg-brand-600 hover:text-white"
                aria-label="GESOPS on YouTube"
              >
                <YoutubeLogo size={17} weight="fill" />
              </a>
            )}
          </div>
        </div>

        <FooterLinkList title="Corporate" items={corporateLinks} />
        <FooterLinkList title="Resources" items={resourceLinks} />

        <div>
          <h2 className="mb-4 font-display text-sm font-semibold text-white">Contact</h2>
          <ul className="space-y-3 text-sm text-brand-300">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} weight="bold" className="mt-0.5 shrink-0 text-brand-400" aria-hidden="true" />
              <a href="https://maps.app.goo.gl/6E4txPdd43NhgXQP6" target="_blank" rel="noopener noreferrer" className={linkClasses}>
                GESOPS Trust Building, 1B Sixth Circular Rd, Cantonments, Accra
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} weight="bold" className="shrink-0 text-brand-400" aria-hidden="true" />
              <a href="tel:+233596921135" className={linkClasses}>059 692 1135</a>
            </li>
            <li className="flex items-center gap-2.5">
              <EnvelopeSimple size={16} weight="bold" className="shrink-0 text-brand-400" aria-hidden="true" />
              <a href="mailto:enquiries@gespensions.com.gh" className={linkClasses}>enquiries@gespensions.com.gh</a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container size="wide" className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-brand-400 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} GESOPS. All Rights Reserved.</span>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => setOpenKey('privacy')} className="transition-colors duration-150 ease-emil-out hover:text-brand-200">
              Privacy Policy
            </button>
            <button type="button" onClick={() => setOpenKey('terms')} className="transition-colors duration-150 ease-emil-out hover:text-brand-200">
              Terms of Use
            </button>
          </div>
        </Container>
      </div>

      <LegalModal open={openKey !== null} onClose={() => setOpenKey(null)} doc={displayedDoc} />
    </footer>
  );
}
