import { Phone, EnvelopeSimple, MapPin } from '@phosphor-icons/react';
import { PageHeader } from '../components/layout/PageHeader';
import { StaggerGroup, StaggerItem } from '../components/ui/StaggerGrid';
import { Reveal } from '../components/ui/Reveal';
import { LinkButton } from '../components/ui/Button';
import { DataBoundary } from '../components/ui/DataBoundary';
import { Skeleton } from '../components/ui/Skeleton';
import { Container } from '../components/ui/Container';
import { useApiTable } from '../hooks/useApiTable';
import type { DistrictRepresentative } from '../lib/cmsTypes';

function ZonesSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-2 rounded-xl border border-gray-100 p-6">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
        </div>
      ))}
    </div>
  );
}

const CONTACT_LINK =
  'inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 ease-emil-out hover:text-brand-700';

function RepCard({ zone }: { zone: DistrictRepresentative }) {
  return (
    <div className="h-full rounded-xl border border-gray-200 p-6">
      <div className="font-mono text-xs uppercase tracking-[0.1em] text-brand-700">{zone.zone_name}</div>
      <h2 className="mt-2 font-display text-lg font-semibold text-ink">{zone.rep_name}</h2>
      <div className="mt-3 flex flex-col gap-2">
        {zone.rep_phone && (
          <a href={`tel:${zone.rep_phone}`} className={CONTACT_LINK}>
            <Phone size={15} weight="bold" className="shrink-0 text-gray-400" aria-hidden="true" />
            {zone.rep_phone}
          </a>
        )}
        {zone.rep_email && (
          <a href={`mailto:${zone.rep_email}`} className={CONTACT_LINK}>
            <EnvelopeSimple size={15} weight="bold" className="shrink-0 text-gray-400" aria-hidden="true" />
            {zone.rep_email}
          </a>
        )}
      </div>
    </div>
  );
}

/**
 * Zones whose representative isn't listed yet are gathered into one panel
 * with the head office contacts, instead of repeating the same "being
 * updated" placeholder card per zone (which made the page look broken).
 * As staff fill in reps through the CMS, those zones move out of the panel
 * and into their own contact cards automatically.
 */
function PendingPanel({ zones, allPending }: { zones: DistrictRepresentative[]; allPending: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-brand-50 ring-1 ring-inset ring-brand-600/10">
      <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
        <div>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-700 ring-1 ring-inset ring-brand-600/15">
            <MapPin size={20} weight="bold" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
            {zones.length === 0
              ? 'Not sure who to contact?'
              : allPending
                ? 'Representatives are being confirmed'
                : 'Other zones are being confirmed'}
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-gray-600">
            {zones.length === 0
              ? 'Our head office can answer your question or connect you with your district representative.'
              : `Contact details for ${allPending ? 'each zone' : 'these zones'} will be listed here soon. Until then, our head office can answer your question or connect you with your district.`}
          </p>

          {zones.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Zones awaiting representative details">
              {zones.map((zone) => (
                <li
                  key={zone.id}
                  title={zone.note ?? undefined}
                  className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink ring-1 ring-inset ring-ink/10"
                >
                  {zone.zone_name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-brand-600/15 pt-8 lg:min-w-[17rem] lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <div className="text-xs font-medium uppercase tracking-[0.05em] text-gray-500">Head office</div>
          <a href="tel:+233596921135" className={CONTACT_LINK}>
            <Phone size={16} weight="bold" className="shrink-0 text-brand-700" aria-hidden="true" />
            059 692 1135
          </a>
          <a href="mailto:enquiries@gespensions.com.gh" className={CONTACT_LINK}>
            <EnvelopeSimple size={16} weight="bold" className="shrink-0 text-brand-700" aria-hidden="true" />
            enquiries@gespensions.com.gh
          </a>
          <div className="pt-2">
            <LinkButton href="/contact" size="md">Contact Support</LinkButton>
          </div>
        </div>
      </div>
    </div>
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
      <section className="bg-white pb-20 pt-14 lg:pb-28 lg:pt-16">
        <Container size="table">
          <DataBoundary state={state} loading={<ZonesSkeleton />}>
            {(zones) => {
              const listed = zones.filter((z) => z.rep_name);
              const pending = zones.filter((z) => !z.rep_name);
              return (
                <div className="space-y-10">
                  {listed.length > 0 && (
                    <StaggerGroup className="grid gap-6 sm:grid-cols-2">
                      {listed.map((zone) => (
                        <StaggerItem key={zone.id}>
                          <RepCard zone={zone} />
                        </StaggerItem>
                      ))}
                    </StaggerGroup>
                  )}
                  <Reveal>
                    <PendingPanel zones={pending} allPending={listed.length === 0} />
                  </Reveal>
                </div>
              );
            }}
          </DataBoundary>
        </Container>
      </section>
    </>
  );
}
