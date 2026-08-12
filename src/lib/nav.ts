export interface NavLink {
  label: string;
  href: string;
}

export const corporateLinks: NavLink[] = [
  { label: 'About Us', href: '#' },
  { label: 'Board', href: '#' },
  { label: 'Management Team', href: '#' },
  { label: 'Service Providers', href: '#' },
  { label: 'District Representatives', href: '#' },
  { label: 'Past Trustees', href: '#' },
];

export const resourceLinks: NavLink[] = [
  { label: 'Annual Reports', href: '#' },
  { label: 'Member Engagement Reports', href: '#' },
  { label: 'Understand Your Benefits', href: '#calculator' },
  { label: 'Forms', href: '#' },
  { label: 'Fact Sheets', href: '#' },
];

export const MEMBER_PORTAL_URL = 'https://www.gespensions.com.gh/crm/member/login.php';
