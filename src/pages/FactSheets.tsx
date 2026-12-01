import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { DocumentList } from '../components/sections/DocumentList';
import { factSheets } from '../data/factSheets';

export default function FactSheets() {
  return (
    <>
      <PageHeader title="Fact Sheets" description="Short, plain-language guides to your Tier-2 benefits, from claiming your benefit to porting and survivor&rsquo;s benefits." />
      <DocumentList groups={factSheets} />
      <HelpStrip />
    </>
  );
}
