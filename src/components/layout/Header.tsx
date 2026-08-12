import { useState } from 'react';
import { LinkButton } from '../ui/Button';
import { NavDropdown } from '../ui/NavDropdown';
import { MobileMenu } from './MobileMenu';
import { useScrollShadow } from '../../hooks/useScrollShadow';
import { corporateLinks, resourceLinks, MEMBER_PORTAL_URL } from '../../lib/nav';

const navLinkClasses =
  'px-3 py-2 text-[13px] font-medium tracking-wide text-gray-600 transition-colors duration-150 ease-emil-out hover:text-brand-700';

export function Header() {
  const scrolled = useScrollShadow();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
    <header
      className={
        'sticky top-0 z-50 bg-white/90 backdrop-blur transition-shadow duration-200 ease-emil-out ' +
        (scrolled ? 'shadow-[0_1px_0_0_rgba(0,0,0,0.06)]' : 'shadow-none')
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-24 items-center justify-between">
          <a href="#" className="flex shrink-0 items-center gap-3">
            <img src="/assets/images/gesops-logo.png" alt="GESOPS - GES Occupational Pension Scheme" className="h-11 w-11 object-contain" />
            <div className="font-display text-base font-semibold tracking-wide text-brand-900">GESOPS</div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            <a href="#" className={navLinkClasses}>Home</a>
            <NavDropdown label="Corporate" items={corporateLinks} />
            <a href="#news" className={navLinkClasses}>News</a>
            <NavDropdown label="Resources" items={resourceLinks} />
            <a href="#support" className={navLinkClasses}>Contact</a>
          </nav>

          <div className="hidden items-center gap-6 lg:flex">
            <a href="tel:+233596921135" className="text-[13px] font-medium text-gray-500 transition-colors duration-150 ease-emil-out hover:text-brand-700">
              059 692 1135
            </a>
            <LinkButton href={MEMBER_PORTAL_URL} size="md">
              Member Portal Login
            </LinkButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-md text-gray-700 transition-colors duration-150 ease-emil-out hover:bg-gray-100 lg:hidden"
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label="Open main menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>

    {/* Rendered outside <header>: backdrop-blur above establishes a containing
        block for position:fixed descendants, which would otherwise trap this
        drawer inside the header's own box instead of the viewport. */}
    <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
