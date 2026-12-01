import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SignIn } from '@phosphor-icons/react';
import { LinkButton } from '../ui/Button';
import { NavDropdown } from '../ui/NavDropdown';
import { Container } from '../ui/Container';
import { MobileMenu } from './MobileMenu';
import { useScrollShadow } from '../../hooks/useScrollShadow';
import { useApiSingleton } from '../../hooks/useApiSingleton';
import { useReducedTransparency } from '../../hooks/useReducedTransparency';
import { corporateLinks, resourceLinks, mediaLinks, MEMBER_PORTAL_URL, type NavLink } from '../../lib/nav';
import type { HeroBanner } from '../../lib/cmsTypes';

// Every nav link reserves a 2px bottom border whether or not it's active —
// so the active indicator never nudges neighboring links sideways by
// changing font weight or adding/removing layout on the fly.
const NAV_LINK_BASE = 'border-b-2 px-3 py-2 text-[13px] font-medium tracking-wide transition-colors duration-150 ease-emil-out';
const NAV_LINK_LIGHT = 'border-transparent text-gray-600 hover:text-brand-700'; // over the header's own white/blurred surface
const NAV_LINK_LIGHT_ACTIVE = 'border-brand-600 text-brand-700';
const NAV_LINK_BLEND = 'border-transparent text-white/90 hover:text-white'; // blended directly onto a dark hero photo
const NAV_LINK_BLEND_ACTIVE = 'border-white text-white';

/** A route is "current" for a hash-anchored nav item (e.g. "/#calculator") only
 * when we're on the page it points into AND that's the active section;
 * for a plain route it's a straightforward path match, extended to cover
 * sub-routes like /news/:slug under the News link. */
function isLinkActive(href: string, pathname: string, hash: string): boolean {
  if (href.includes('#')) {
    const [path, linkHash] = href.split('#');
    return (path || '/') === pathname && hash === `#${linkHash}`;
  }
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function dropdownIsActive(items: NavLink[], pathname: string, hash: string): boolean {
  return items.some((item) => !item.external && isLinkActive(item.href, pathname, hash));
}

export function Header() {
  const location = useLocation();
  const scrolled = useScrollShadow();
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedTransparency = useReducedTransparency();

  // The header only has something worth blending into where a hero photo
  // extends behind it — dark enough for white nav text to read. On the
  // homepage that's conditional on the CMS-edited banner actually carrying a
  // photo; on the contact page, AfuaHero's background image is static and
  // always there. Everywhere else it's the same solid bar as always.
  // Reduced-transparency users skip this entirely: matches the `.material`
  // CSS fallback elsewhere, so a header that's meant to vanish never forces
  // itself opaque-with-white-text via that fallback while this logic still
  // thinks it's invisible.
  const isHome = location.pathname === '/';
  const isContact = location.pathname === '/contact';
  const heroState = useApiSingleton<HeroBanner>('hero-banner.php');
  const homeHeroHasPhoto = heroState.status === 'ready' && Boolean(heroState.data.banner_image_url);
  const pageHasPhotoHero = isHome ? homeHeroHasPhoto : isContact;
  const blended = pageHasPhotoHero && !scrolled && !reducedTransparency;

  function navLinkClass(href: string) {
    const active = isLinkActive(href, location.pathname, location.hash);
    const tone = blended ? (active ? NAV_LINK_BLEND_ACTIVE : NAV_LINK_BLEND) : active ? NAV_LINK_LIGHT_ACTIVE : NAV_LINK_LIGHT;
    return `${NAV_LINK_BASE} ${tone}`;
  }

  function dropdownTriggerClass(items: NavLink[]) {
    const active = dropdownIsActive(items, location.pathname, location.hash);
    return blended ? (active ? NAV_LINK_BLEND_ACTIVE : NAV_LINK_BLEND) : active ? NAV_LINK_LIGHT_ACTIVE : NAV_LINK_LIGHT;
  }

  return (
    <>
    <header
      className={
        'material sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ease-emil-out ' +
        (blended
          ? 'bg-transparent shadow-none'
          // 90%, not 70%: at 70%, scrolling past a dark section (the USSD or
          // Support bands) let enough of it bleed through the blur to wash
          // nav text below AA contrast — a pre-existing bug, not new here.
          : 'bg-white/90 backdrop-blur-xl backdrop-saturate-[1.8] ' + (scrolled ? 'shadow-[0_8px_24px_-16px_rgba(16,32,26,0.25)]' : 'shadow-none'))
      }
    >
      {/* Self-contained scrim, independent of whatever photo (if any) is
          actually behind the header: guarantees the nav text stays readable
          even if a future banner photo isn't dark enough up here, or fails
          to load — a stacked gradient elsewhere in the DOM isn't something
          contrast tooling (or a guarantee) can rely on. Its own opacity
          crossfades instead of the gradient itself animating, since browsers
          don't smoothly transition between two different gradients. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-transparent transition-opacity duration-300 ease-emil-out ${blended ? 'opacity-100' : 'opacity-0'}`}
      />
      <Container size="wide" className="relative z-10">
        <div className="flex h-[72px] items-center justify-between">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img src="/assets/images/gesops-logo.png" alt="GESOPS - GES Occupational Pension Scheme" className="h-16 w-16 shrink-0 rounded-full bg-white object-cover" />
            <div className={`font-display text-base font-semibold tracking-wide transition-colors duration-300 ease-emil-out ${blended ? 'text-white' : 'text-brand-900'}`}>
              GESOPS Trust
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            <Link to="/" className={navLinkClass('/')} aria-current={isLinkActive('/', location.pathname, location.hash) ? 'page' : undefined}>
              Home
            </Link>
            <NavDropdown label="Corporate" items={corporateLinks} triggerClassName={dropdownTriggerClass(corporateLinks)} />
            <Link to="/news" className={navLinkClass('/news')} aria-current={isLinkActive('/news', location.pathname, location.hash) ? 'page' : undefined}>
              News
            </Link>
            <NavDropdown label="Media" items={mediaLinks} triggerClassName={dropdownTriggerClass(mediaLinks)} />
            <NavDropdown label="Resources" items={resourceLinks} triggerClassName={dropdownTriggerClass(resourceLinks)} />
            <Link
              to="/contact"
              className={navLinkClass('/contact')}
              aria-current={isLinkActive('/contact', location.pathname, location.hash) ? 'page' : undefined}
            >
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex">
            <LinkButton href={MEMBER_PORTAL_URL} size="md">
              <SignIn size={17} weight="bold" />
              Member Portal Login
            </LinkButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={
              '-mr-2.5 flex h-11 w-11 items-center justify-center rounded-md transition-colors duration-300 ease-emil-out lg:hidden ' +
              (blended ? 'text-white hover:bg-white/10' : 'text-gray-700 hover:bg-gray-100')
            }
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label="Open main menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </Container>
    </header>

    {/* Rendered outside <header>: backdrop-blur above establishes a containing
        block for position:fixed descendants, which would otherwise trap this
        drawer inside the header's own box instead of the viewport. */}
    <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
