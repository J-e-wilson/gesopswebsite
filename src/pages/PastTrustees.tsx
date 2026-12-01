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
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b-2 border-ink">
                        <th className="py-3 pr-4 font-mono text-xs uppercase tracking-[0.1em] text-gray-500">Name</th>
                        <th className="py-3 pr-4 font-mono text-xs uppercase tracking-[0.1em] text-gray-500">Role</th>
                        <th className="py-3 pr-4 font-mono text-xs uppercase tracking-[0.1em] text-gray-500">Appointed</th>
                        <th className="py-3 font-mono text-xs uppercase tracking-[0.1em] text-gray-500">Exited</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {trustees.map((trustee) => (
                        <tr key={trustee.id}>
                          <td className="py-3.5 pr-4 font-display font-medium text-ink">{trustee.name}</td>
                          <td className="py-3.5 pr-4">
                            <span className={trustee.role === 'Chairman' ? 'font-medium text-brand-700' : 'text-gray-500'}>{trustee.role}</span>
                          </td>
                          <td className="py-3.5 pr-4 font-mono text-xs text-gray-500">{trustee.appointed}</td>
                          <td className="py-3.5 font-mono text-xs text-gray-500">{trustee.exited}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>
            )}
          </DataBoundary>
        </Container>
      </section>
      <HelpStrip title="Have a question for the Scheme?" body="Our support team can answer your question or pass it on to the right person." />
    </>
  );
}
