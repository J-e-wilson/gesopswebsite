import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { DocumentList } from '../components/sections/DocumentList';
import { DataBoundary } from '../components/ui/DataBoundary';
import { DocumentListSkeleton } from '../components/ui/Skeleton';
import { useApiTable } from '../hooks/useApiTable';
import { groupDocuments } from '../lib/groupDocuments';
import type { FormDoc } from '../lib/cmsTypes';

export default function Forms() {
  const state = useApiTable<FormDoc>('forms');

  return (
    <>
      <PageHeader title="Forms" description="Download the forms you need to enrol, update your details, port your benefit, or apply for withdrawal." />
      <DataBoundary state={state} loading={<DocumentListSkeleton />}>
        {(rows) => (
          <DocumentList
            groups={groupDocuments(rows, (r) => ({
              title: r.title,
              meta: r.file_size_label ?? '',
              href: r.file_url,
            }))}
          />
        )}
      </DataBoundary>
      <HelpStrip />
    </>
  );
}
