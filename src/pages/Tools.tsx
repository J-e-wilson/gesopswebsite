import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { DocumentList } from '../components/sections/DocumentList';
import { tools } from '../data/tools';

export default function Tools() {
  return (
    <>
      <PageHeader title="Tools" description="Reference documents and calculators to help you understand your pension." />
      <DocumentList groups={tools} />
      <HelpStrip />
    </>
  );
}
