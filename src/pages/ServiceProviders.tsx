import { PageHeader } from '../components/layout/PageHeader';
import { StaggerGroup, StaggerItem } from '../components/ui/StaggerGrid';
import { Skeleton } from '../components/ui/Skeleton';
import { Container } from '../components/ui/Container';
import { useApiTable } from '../hooks/useApiTable';
import type { ServiceProviderCategory, ServiceProvider } from '../lib/cmsTypes';

const TINTS = ['border-brand-600', 'border-navy-700', 'border-torch-600'];

/**
 * Real, verified logos for the providers seeded today — keyed by exact
 * company_name so a staff rename or a newly added provider through the
 * admin panel falls back to the plain text pill instead of breaking.
 * IC Asset Managers' only available brand asset is reverse-colorway (white
 * mark on dark), hence `dark: true` to flip that one card's background
 * instead of forcing a white logo onto a white card.
 */
const PROVIDER_LOGOS: Record<string, { src: string; dark?: boolean }> = {
  'IC Asset Managers': { src: '/assets/images/providers/ic-asset-managers.png', dark: true },
  'InvestCorp Asset Management Ltd': { src: '/assets/images/providers/investcorp.png' },
  'WAICA Re Capital Limited': { src: '/assets/images/providers/waica-re-capital.png' },
  'Universal Merchant Bank Limited': { src: '/assets/images/providers/umb.png' },
  'Apex Trustee Limited': { src: '/assets/images/providers/apex-trustee.png' },
};

function CategoriesSkeleton() {
  return (
    <Container size="table" className="space-y-14 py-20 lg:py-28">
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
      <section className="bg-white py-20 lg:py-28">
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
                            className={`rounded-lg border p-5 ${logo.dark ? 'border-ink bg-ink' : 'border-gray-200 bg-white'}`}
                          >
                            <div className="flex h-12 items-center justify-center">
                              <img
                                src={logo.src}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                            <div className={`mt-3 text-center text-xs font-medium ${logo.dark ? 'text-white' : 'text-gray-600'}`}>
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
    </>
  );
}
