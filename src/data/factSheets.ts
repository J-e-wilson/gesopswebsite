import type { DocGroup } from '../components/sections/DocumentList';

const BASE = 'https://www.gespensions.com.gh/bfd_download/';

export const factSheets: DocGroup[] = [
  {
    label: 'Fact Sheets',
    docs: [
      { title: 'F.A.Q', meta: 'PDF, 3.85 MB', href: `${BASE}f-a-q/` },
      { title: '5 Easy Steps to Claim your GESOPS Tier-2 Benefits', meta: 'PDF, 1.32 MB', href: `${BASE}5-easy-steps-to-claim-your-gesops-tier-2-benefits/` },
      { title: '8 Things to know about GESOPS Tier-2', meta: 'PDF, 944.05 KB', href: `${BASE}8-things-to-know-about-gesops-tier-2/` },
      { title: 'Three Sources of Benefits', meta: 'PDF, 997.96 KB', href: `${BASE}three-sources-of-benefits-gesops-tier-2-retirement-benefits/` },
      { title: 'The 2 Pension Categories', meta: 'PDF, 841.56 KB', href: `${BASE}the-2-pension-categories-gesops-tier-2-retirement-benefits/` },
      { title: 'Interim TPFA Benefits', meta: 'PDF, 1.54 MB', href: `${BASE}interim-tpfa-benefits-gesops-tier-2-retirement-benefits/` },
      { title: 'Retirement', meta: 'PDF, 1.44 MB', href: `${BASE}retirement-gesops-tier-2-retirement-benefits/` },
      { title: 'Survivor’s Benefits', meta: 'PDF, 1.08 MB', href: `${BASE}survivors-benefits-gesops-tier-2-retirement-benefits/` },
      { title: 'Porting In', meta: 'PDF, 670.66 KB', href: `${BASE}porting-in-gesops-tier-2-retirement-benefits/` },
      { title: 'Porting Out', meta: 'PDF, 730.61 KB', href: `${BASE}porting-out-gesops-tier-2-retirement-benefits/` },
      { title: 'Permanent Emigration', meta: 'PDF, 683.81 KB', href: `${BASE}permanent-emigration-gesops-tier-2-retirement-benefits/` },
      { title: 'Invalidity Pensions', meta: 'PDF, 888.80 KB', href: `${BASE}invalidity-pensions-gesops-tier-2-retirement-benefits/` },
      { title: 'Payment Benefits to Retiring GESOPS Members', meta: 'PDF, 1.27 MB', href: `${BASE}payment-benefits-to-retiring-gesops-members/` },
    ],
  },
];
