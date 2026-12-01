import { Phone, EnvelopeSimple } from '@phosphor-icons/react';
import { PageHeader } from '../components/layout/PageHeader';
import { StaggerGroup, StaggerItem } from '../components/ui/StaggerGrid';
import { LinkButton } from '../components/ui/Button';
import { DataBoundary } from '../components/ui/DataBoundary';
import { Skeleton } from '../components/ui/Skeleton';
import { Container } from '../components/ui/Container';
import { useApiTable } from '../hooks/useApiTable';
import type { DistrictRepresentative } from '../lib/cmsTypes';

function ZonesSkeleton() {
  return (
    <Container size="table" className="py-20 lg:py-28">
      <div className="grid gap-6 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2 rounded-xl border border-gray-100 p-6">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-3/4" />
          </div>
        ))}
      </div>
    </Container>
  );
}

export default function DistrictRepresentatives() {
  const state = useApiTable<DistrictRepresentative>('district-representatives');

  return (
    <>
      <PageHeader
        title="Our District Representatives"
        description="GESOPS district representatives are your local point of contact across every zone of Ghana."
      />
      <section className="bg-white py-20 lg:py-28">
        <Container size="table">
          <DataBoundary state={state} loading={<ZonesSkeleton />}>
            {(zones) => (
              <StaggerGroup className="grid gap-6 sm:grid-cols-2">
                {zones.map((zone) => (
                  <StaggerItem key={zone.id} className="rounded-xl border border-gray-100 p-6">
                    <h2 className="font-display font-semibold text-ink">{zone.zone_name}</h2>
                    {zone.rep_name ? (
                      <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-gray-600">
                        <div className="font-medium text-ink">{zone.rep_name}</div>
                        {zone.rep_phone && (
                          <a
                            href={`tel:${zone.rep_phone}`}
                            className="flex items-center gap-1.5 transition-colors duration-150 ease-emil-out hover:text-brand-700"
                          >
                            <Phone size={14} weight="bold" className="shrink-0 text-gray-400" aria-hidden="true" />
                            {zone.rep_phone}
                          </a>
                        )}
                        {zone.rep_email && (
                          <a
                            href={`mailto:${zone.rep_email}`}
                            className="flex items-center gap-1.5 transition-colors duration-150 ease-emil-out hover:text-brand-700"
                          >
                            <EnvelopeSimple size={14} weight="bold" className="shrink-0 text-gray-400" aria-hidden="true" />
                            {zone.rep_email}
                          </a>
                        )}
                      </div>
                    ) : (
                      <p className="mt-2 text-sm leading-relaxed text-gray-500">
                        {zone.note || 'Representative details for this zone are being updated. In the meantime, reach our head office directly.'}
                      </p>
                    )}
                  </StaggerItem>
                ))}
              </StaggerGroup>
            )}
          </DataBoundary>

          <div className="mt-12 rounded-xl bg-brand-50 p-8 text-center">
            <h2 className="font-display text-lg font-semibold text-ink">Need to reach someone in your district now?</h2>
            <p className="mt-2 text-sm text-gray-600">Our support team can connect you directly, or point you to your nearest representative.</p>
            <div className="mt-6">
              <LinkButton href="/contact" size="md">Contact Support</LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
