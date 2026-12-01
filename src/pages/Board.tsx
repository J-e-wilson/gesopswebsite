import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { PeopleGrid } from '../components/sections/PeopleGrid';
import { DataBoundary } from '../components/ui/DataBoundary';
import { PeopleGridSkeleton } from '../components/ui/Skeleton';
import { useApiTable } from '../hooks/useApiTable';
import type { BoardMember } from '../lib/cmsTypes';

export default function Board() {
  const state = useApiTable<BoardMember>('board');

  return (
    <>
      <PageHeader
        title="Board of Trustees"
        description="GESOPS is governed by a Board of Trustees drawn from the education sector, teacher unions, and independent professionals, overseeing the Scheme on behalf of every member."
      />
      <DataBoundary state={state} loading={<PeopleGridSkeleton />}>
        {(rows) => (
          <PeopleGrid
            people={rows.map((m) => ({ name: m.name, role: m.role, bio: m.bio, institution: m.is_institution, photoUrl: m.photo_url }))}
          />
        )}
      </DataBoundary>
      <HelpStrip title="Have a question for the Scheme?" body="Our support team can answer your question or pass it on to the right person." />
    </>
  );
}
