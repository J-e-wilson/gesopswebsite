import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { Reveal } from '../components/ui/Reveal';
import { DataBoundary } from '../components/ui/DataBoundary';
import { TableSkeleton } from '../components/ui/Skeleton';
import { Container } from '../components/ui/Container';
import { useApiTable } from '../hooks/useApiTable';
import type { PastTrustee } from '../lib/cmsTypes';

export default function PastTrustees() {
  const state = useApiTable<PastTrustee>('past-trustees');

  return (
    <>
      <PageHeader title="Past Trustees" description="Honouring the trustees who have served on the GESOPS Board of Trustees since the Scheme&rsquo;s founding in 2016." />
      <section className="bg-white pb-20 pt-14 lg:pb-28 lg:pt-16">
        <Container size="table">
          <DataBoundary state={state} loading={<TableSkeleton />}>
            {(trustees) => (
              <Reveal>
                {/* Phones: a stacked list, so every trustee's dates are visible
                    without sideways scrolling through a table wider than the screen. */}
                <ul className="divide-y divide-gray-100 border-t-2 border-ink sm:hidden">
                  {trustees.map((trustee) => (
                    <li key={trustee.id} className="py-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-display font-medium text-ink">{trustee.name}</span>
                        <span className={`shrink-0 text-sm ${trustee.role === 'Chairman' ? 'font-medium text-brand-700' : 'text-gray-500'}`}>{trustee.role}</span>
                      </div>
                      <div className="mt-1 text-sm text-gray-500">
                        {trustee.appointed} to {trustee.exited}
                      </div>
                    </li>
                  ))}
                </ul>

                <table className="hidden w-full border-collapse text-left text-sm sm:table">
                  <thead>
                    <tr className="border-b-2 border-ink">
                      <th className="py-3 pr-4 text-xs font-semibold text-gray-500">Name</th>
                      <th className="py-3 pr-4 text-xs font-semibold text-gray-500">Role</th>
                      <th className="py-3 pr-4 text-xs font-semibold text-gray-500">Appointed</th>
                      <th className="py-3 text-xs font-semibold text-gray-500">Exited</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {trustees.map((trustee) => (
                      <tr key={trustee.id}>
                        <td className="py-3.5 pr-4 font-display font-medium text-ink">{trustee.name}</td>
                        <td className="py-3.5 pr-4">
                          <span className={trustee.role === 'Chairman' ? 'font-medium text-brand-700' : 'text-gray-500'}>{trustee.role}</span>
                        </td>
                        <td className="py-3.5 pr-4 tabular-nums text-gray-500">{trustee.appointed}</td>
                        <td className="py-3.5 tabular-nums text-gray-500">{trustee.exited}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
            )}
          </DataBoundary>
        </Container>
      </section>
      <HelpStrip title="Have a question for the Scheme?" body="Our support team can answer your question or pass it on to the right person." />
    </>
  );
}
