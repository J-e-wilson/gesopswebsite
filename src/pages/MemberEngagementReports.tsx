import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { DocumentList } from '../components/sections/DocumentList';
import { DataBoundary } from '../components/ui/DataBoundary';
import { DocumentListSkeleton } from '../components/ui/Skeleton';
import { useApiTable } from '../hooks/useApiTable';
import { groupDocuments } from '../lib/groupDocuments';
import type { MemberEngagementReport } from '../lib/cmsTypes';

// Falls back to the live listing page when a report hasn't had its file
// attached through the CMS yet — never a guessed, possibly-broken link.
const LIVE_PAGE = 'https://www.gespensions.com.gh/member-engagement-reports/';

function formatDate(iso: string | null) {
  if (!iso) return '';
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function MemberEngagementReportsPage() {
  const state = useApiTable<MemberEngagementReport>('member-engagement-reports');

  return (
    <>
      <PageHeader title="Member Engagement Reports" description="Regional engagement tour reports, published as GESOPS visits members across every region of Ghana." />
      <DataBoundary state={state} loading={<DocumentListSkeleton />}>
        {(rows) => (
          <DocumentList
            groups={groupDocuments(rows, (r) => ({
              title: r.title,
              meta: [r.file_size_label, formatDate(r.published_date)].filter(Boolean).join(' · '),
              href: r.file_url || LIVE_PAGE,
              external: !r.file_url,
              // Every report is a PDF, whether it's attached here yet or still on the live site.
              kind: 'pdf',
            }))}
          />
        )}
      </DataBoundary>
      <HelpStrip />
    </>
  );
}
