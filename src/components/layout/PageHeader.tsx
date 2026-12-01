import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { CaretRight } from '@phosphor-icons/react';
import { Reveal } from '../ui/Reveal';
import { Container } from '../ui/Container';
import { useReducedMotionSafe } from '../../hooks/useReducedMotionSafe';
import { corporateLinks, resourceLinks, type NavLink } from '../../lib/nav';

interface Crumb {
  label: string;
  /** Omitted for menu groups with no page of their own, and for the current page. */
  href?: string;
}

const SECTIONS: { label: string; links: NavLink[] }[] = [
  { label: 'Corporate', links: corporateLinks },
  { label: 'Resources', links: resourceLinks },
];

/**
 * Wayfinding derived from the nav menus themselves, so a page added to a
 * dropdown in nav.ts gets the right trail with no extra wiring:
 * Home / Corporate / Board, Home / Resources / Forms, Home / News / Article.
 */
function useBreadcrumb(): Crumb[] {
  const { pathname } = useLocation();
  if (pathname === '/news') return [{ label: 'Home', href: '/' }, { label: 'News' }];
  if (pathname.startsWith('/news/')) return [{ label: 'Home', href: '/' }, { label: 'News', href: '/news' }, { label: 'Article' }];
  for (const section of SECTIONS) {
    const link = section.links.find((l) => !l.external && l.href === pathname);
    if (link) return [{ label: 'Home', href: '/' }, { label: section.label }, { label: link.label }];
  }
  return [{ label: 'Home', href: '/' }];
}

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
}

/**
 * Shared header band for interior pages (everything except home and contact,
 * which have their own heroes). A deep green band with the Adinkra symbol
 * pattern behind one clear heading: no eyebrow, generous space.
 *
 * A breadcrumb above the heading says where the page sits in the menus.
 *
 * The pattern art runs dark at the top left to bright green at the bottom
 * right. A soft radial shade sits behind the centred text so the heading and
 * description keep strong contrast wherever the gradient falls.
 */
export function PageHeader({ title, description }: PageHeaderProps) {
  const reduced = useReducedMotionSafe();
  const crumbs = useBreadcrumb();

  return (
    <section className="relative isolate overflow-hidden bg-brand-900 pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
      {/* Decorative pattern: a slow settle from slightly zoomed in. */}
      <motion.img
        src="/assets/images/adinkra-green.webp"
        srcSet="/assets/images/adinkra-green-1200.webp 1200w, /assets/images/adinkra-green.webp 2400w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full select-none object-cover"
        initial={reduced ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 60% 75% at 50% 50%, rgba(0, 38, 18, 0.45) 0%, rgba(0, 38, 18, 0.15) 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <Container size="prose" className="text-center">
        <Reveal>
          {crumbs.length > 1 && (
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm text-white/75">
                {crumbs.map((crumb, i) => {
                  const last = i === crumbs.length - 1;
                  return (
                    <li key={crumb.label} className="flex items-center gap-1.5">
                      {crumb.href ? (
                        <Link
                          to={crumb.href}
                          className="rounded-sm transition-colors duration-150 ease-emil-out hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className={last ? 'font-medium text-white' : undefined} aria-current={last ? 'page' : undefined}>
                          {crumb.label}
                        </span>
                      )}
                      {!last && <CaretRight size={12} weight="bold" className="text-white/50" aria-hidden="true" />}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1>
          {description && <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85">{description}</p>}
        </Reveal>
      </Container>
    </section>
  );
}
