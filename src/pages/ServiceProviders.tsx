import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { StaggerGroup, StaggerItem } from '../components/ui/StaggerGrid';
import { Skeleton } from '../components/ui/Skeleton';
import { Container } from '../components/ui/Container';
import { useApiTable } from '../hooks/useApiTable';
import type { ServiceProviderCategory, ServiceProvider } from '../lib/cmsTypes';

const TINTS = ['border-brand-600', 'border-navy-700', 'border-torch-600'];

/**
 * Real, verified logos for the providers seeded today, keyed by exact
 * company_name so a staff rename or a newly added provider through the
 * admin panel falls back to the plain text pill instead of breaking.
 * Every logo sits on the same white tile. IC Asset Managers' original asset
 * is a white mark for dark backgrounds, so ic-asset-managers-ink.png is that
 * same mark recoloured to the site's ink (orange dots untouched).
 * `height` evens out the logos' visual weight: wide wordmarks need less
 * height than stacked ones to read at the same size.
 */
const PROVIDER_LOGOS: Record<string, { src: string; height: string }> = {
  'IC Asset Managers': { src: '/assets/images/providers/ic-asset-managers-ink.png', height: 'h-14' },
  'InvestCorp Asset Management Ltd': { src: '/assets/images/providers/investcorp.png', height: 'h-9' },
  'WAICA Re Capital Limited': { src: '/assets/images/providers/waica-re-capital.png', height: 'h-11' },
  'Universal Merchant Bank Limited': { src: '/assets/images/providers/umb.png', height: 'h-11' },
  'Apex Trustee Limited': { src: '/assets/images/providers/apex-trustee.png', height: 'h-16' },
};

function CategoriesSkeleton() {
  return (
    <Container size="table" className="space-y-14 pb-20 pt-14 lg:pb-28 lg:pt-16">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="space-y-4 border-t-2 border-gray-100 pt-6">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-full max-w-2xl" />
          <div className="flex gap-3 pt-1">
            <Skeleton className="h-9 w-32 rounded-full" />
            <Skeleton className="h-9 w-40 rounded-full" />
          </div>
        </div>
      ))}
    </Container>
  );
}

function Notice({ title, body }: { title: string; body: string }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <h2 className="font-display text-lg font-semibold text-ink">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-500">{body}</p>
    </div>
  );
}

export default function ServiceProviders() {
  const categoriesState = useApiTable<ServiceProviderCategory>('service-categories');
  const providersState = useApiTable<ServiceProvider>('service-providers');

  return (
    <>
      <PageHeader
        title="Service Providers"
        description="GESOPS works with licensed, regulated service providers across fund management, custody, and administration to safeguard and grow member contributions."
      />
      <section className="bg-white pb-20 pt-14 lg:pb-28 lg:pt-16">
        <Container size="table">
          {categoriesState.status === 'error' || providersState.status === 'error' ? (
            <Notice title="Couldn't load this content" body="Something went wrong reaching the content service. Please refresh, or try again shortly." />
          ) : categoriesState.status === 'loading' || providersState.status === 'loading' ? (
            <CategoriesSkeleton />
          ) : (
            <StaggerGroup className="space-y-14">
              {categoriesState.data.map((category, i) => (
                <StaggerItem key={category.id} className={`border-t-2 pt-6 ${TINTS[i % TINTS.length]}`}>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{category.label}</h2>
                  <p className="mt-2 max-w-2xl text-gray-600">{category.description}</p>
                  <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {providersState.data
                      .filter((p) => p.category_id === category.id)
                      .map((provider) => {
                        const logo = PROVIDER_LOGOS[provider.company_name];
                        if (!logo) {
                          return (
                            <li key={provider.id} className="flex items-center rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-ink">
                              {provider.company_name}
                            </li>
                          );
                        }
                        return (
                          <li
                            key={provider.id}
                            className="flex flex-col items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white px-5 pb-4 pt-6 transition-[border-color,box-shadow] duration-200 ease-emil-out hover:border-brand-600/30 hover:shadow-[0_10px_30px_-18px_rgba(16,32,26,0.35)]"
                          >
                            <div className="flex h-16 w-full items-center justify-center">
                              <img
                                src={logo.src}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className={`${logo.height} w-auto max-w-[85%] object-contain`}
                              />
                            </div>
                            <div className="w-full border-t border-gray-100 pt-3 text-center text-xs font-medium text-gray-600">
                              {provider.company_name}
                            </div>
                          </li>
                        );
                      })}
                  </ul>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </Container>
      </section>
      <HelpStrip title="Have a question for the Scheme?" body="Our support team can answer your question or pass it on to the right person." />
    </>
  );
}
