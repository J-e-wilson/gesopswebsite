import type { DocGroup } from '../components/sections/DocumentList';

const BASE = 'https://www.gespensions.com.gh/bfd_download/';

export const tools: DocGroup[] = [
  {
    label: 'Pensions Act',
    docs: [
      { title: 'Rules of the GESOPS Scheme', meta: 'PDF, 946.52 KB', href: `${BASE}rules-of-the-ghana-education-service-occupational-pension-scheme/` },
      { title: 'National Pensions Act, 2008 (Act 766)', meta: 'PDF, 487.18 KB', href: `${BASE}national-pensions-act-2008-act-766/` },
      { title: 'National Pensions (Amendment) Act, 2014 (Act 883)', meta: 'PDF, 1.51 MB', href: `${BASE}national-pensions-amendment-act-2014-act-883/` },
    ],
  },
  {
    label: 'Calculators',
    docs: [
      {
        title: 'SSNIT Pensions Calculator',
        meta: 'External tool, opens on ssnit.org.gh',
        href: 'http://info.ssnit.org.gh/sites/self-services/_layouts/15/PintarID.Portal/Portals/General_PensionCalculatorForm.aspx',
        external: true,
      },
    ],
  },
];
