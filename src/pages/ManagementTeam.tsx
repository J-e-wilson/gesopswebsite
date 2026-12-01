import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { PeopleGrid } from '../components/sections/PeopleGrid';
import { DataBoundary } from '../components/ui/DataBoundary';
import { PeopleGridSkeleton } from '../components/ui/Skeleton';
import { useApiTable } from '../hooks/useApiTable';
import type { ManagementTeamMember } from '../lib/cmsTypes';

export default function ManagementTeam() {
  const state = useApiTable<ManagementTeamMember>('management-team');

  return (
    <>
      <PageHeader
        title="Management Team"
        description="The day-to-day operations of GESOPS are run by an experienced leadership team across finance, operations, IT, audit, and investment monitoring."
      />
      <DataBoundary state={state} loading={<PeopleGridSkeleton count={6} />}>
        {(rows) => <PeopleGrid people={rows.map((m) => ({ name: m.name, role: m.role, bio: m.bio, photoUrl: m.photo_url }))} />}
      </DataBoundary>
      <HelpStrip title="Have a question for the Scheme?" body="Our support team can answer your question or pass it on to the right person." />
    </>
  );
}
