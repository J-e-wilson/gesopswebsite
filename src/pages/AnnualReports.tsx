import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { DocumentList } from '../components/sections/DocumentList';
import { DataBoundary } from '../components/ui/DataBoundary';
import { DocumentListSkeleton } from '../components/ui/Skeleton';
import { useApiTable } from '../hooks/useApiTable';
import { groupDocuments } from '../lib/groupDocuments';
import type { AnnualReport } from '../lib/cmsTypes';

function formatDate(iso: string | null) {
  if (!iso) return '';
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function AnnualReports() {
  const state = useApiTable<AnnualReport>('annual-reports');

  return (
    <>
      <PageHeader title="Annual Reports" description="Audited financial reports for the GESOPS Scheme, published each year for full transparency to members and stakeholders." />
      <DataBoundary state={state} loading={<DocumentListSkeleton />}>
        {(rows) => (
          <DocumentList
            groups={groupDocuments(rows, (r) => ({
              title: r.title,
              meta: [r.file_size_label, formatDate(r.published_date)].filter(Boolean).join(' · '),
              href: r.file_url,
            }))}
          />
        )}
      </DataBoundary>
      <HelpStrip />
    </>
  );
}
